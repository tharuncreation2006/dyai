
import os
import httpx
from dotenv import load_dotenv

load_dotenv()

OLLAMA_URL = os.getenv(
    "OLLAMA_BASE_URL",
    "http://127.0.0.1:11434"
).rstrip("/")

GATEWAY_TOKEN = os.getenv("OLLAMA_GATEWAY_TOKEN")

CHAT_MODEL = os.getenv("OLLAMA_CHAT_MODEL", "llama3.2:3b")
EMBED_MODEL = os.getenv("OLLAMA_EMBED_MODEL", "embeddinggemma")

if not GATEWAY_TOKEN:
    raise RuntimeError("OLLAMA_GATEWAY_TOKEN is missing")

HEADERS = {
    "Authorization": f"Bearer {GATEWAY_TOKEN}",
    "ngrok-skip-browser-warning": "true"
}


async def generate_chat(messages):
    try:
        async with httpx.AsyncClient(timeout=180.0) as client:
            response = await client.post(
                f"{OLLAMA_URL}/api/chat",
                headers=HEADERS,
                json={
                    "model": CHAT_MODEL,
                    "messages": messages,
                    "stream": False
                }
            )

            response.raise_for_status()

            data = response.json()

            # Extract the actual assistant text
            answer = data.get("message", {}).get("content", "")

            if not answer:
                raise RuntimeError(
                    "Ollama returned an empty chat response"
                )

            return answer.strip()

    except httpx.ConnectError as e:
        raise RuntimeError(
            f"Cannot connect to Ollama chat server at {OLLAMA_URL}: {e}"
        )

    except httpx.TimeoutException as e:
        raise RuntimeError(
            "Ollama chat request timed out"
        ) from e

    except httpx.HTTPStatusError as e:
        raise RuntimeError(
            f"Ollama chat HTTP error {e.response.status_code}: "
            f"{e.response.text[:500]}"
        ) from e

async def create_embeddings(texts):
    try:
        async with httpx.AsyncClient(timeout=180.0) as client:
            response = await client.post(
                f"{OLLAMA_URL}/api/embed",
                headers=HEADERS,
                json={
                    "model": EMBED_MODEL,
                    "input": texts
                }
            )

            response.raise_for_status()
            data = response.json()

            embeddings = data.get("embeddings")

            if not embeddings:
                raise RuntimeError(
                    "Ollama returned an empty embeddings response"
                )

            return embeddings

    except httpx.ConnectError as e:
        raise RuntimeError(
            f"Cannot connect to Ollama embedding server at {OLLAMA_URL}: {e}"
        ) from e

    except httpx.TimeoutException as e:
        raise RuntimeError(
            "Ollama embedding request timed out after 180 seconds"
        ) from e

    except httpx.HTTPStatusError as e:
        raise RuntimeError(
            f"Ollama embedding HTTP error {e.response.status_code}: "
            f"{e.response.text[:500]}"
        ) from e
