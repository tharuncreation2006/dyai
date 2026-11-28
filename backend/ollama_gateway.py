
import os
import secrets
import httpx

from fastapi import FastAPI, Header, HTTPException
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Ollama Gateway")

# Local Ollama server
OLLAMA_LOCAL_URL = os.getenv(
    "OLLAMA_LOCAL_URL",
    "http://127.0.0.1:11434"
).rstrip("/")

GATEWAY_TOKEN = os.getenv("OLLAMA_GATEWAY_TOKEN")

if not GATEWAY_TOKEN:
    raise RuntimeError("OLLAMA_GATEWAY_TOKEN is missing")


@app.get("/health")
async def health():
    return {"status": "ok", "service": "ollama-gateway"}


def verify_token(authorization: str):
    expected = f"Bearer {GATEWAY_TOKEN}"

    if not secrets.compare_digest(authorization, expected):
        raise HTTPException(
            status_code=401,
            detail="Unauthorized"
        )


async def forward_to_ollama(endpoint: str, payload: dict):
    try:
        async with httpx.AsyncClient(timeout=180.0) as client:
            response = await client.post(
                f"{OLLAMA_LOCAL_URL}/{endpoint}",
                json=payload
            )

            if not response.is_success:
                raise HTTPException(
                    status_code=response.status_code,
                    detail=response.text
                )

            return response.json()

    except httpx.ConnectError:
        raise HTTPException(
            status_code=502,
            detail="Gateway cannot connect to local Ollama"
        )

    except httpx.TimeoutException:
        raise HTTPException(
            status_code=504,
            detail="Ollama request timed out"
        )


@app.post("/api/chat")
async def chat(
    payload: dict,
    authorization: str = Header(default="")
):
    verify_token(authorization)

    return await forward_to_ollama(
        "api/chat",
        payload
    )


@app.post("/api/embed")
async def embed(
    payload: dict,
    authorization: str = Header(default="")
):
    verify_token(authorization)

    return await forward_to_ollama(
        "api/embed",
        payload
    )
