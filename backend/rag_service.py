"""Model-free document retrieval and extractive answering for the chatbot.

This service uses only Python text processing (BM25-style keyword retrieval).
It does not call Ollama, OpenAI, Gemini, embeddings, or any external AI API.
"""
import io
import math
import re
from collections import Counter
from datetime import datetime, timezone

from fastapi import HTTPException, UploadFile
from pypdf import PdfReader
from docx import Document


from database import db

documents = db["documents"]
chunks_collection = db["document_chunks"]

MAX_FILE_SIZE = 10 * 1024 * 1024
CHUNK_SIZE = 900
CHUNK_OVERLAP = 140
MAX_CHUNKS = 500

STOPWORDS = {
    "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
    "do", "does", "did", "to", "of", "in", "on", "at", "for", "from",
    "with", "by", "and", "or", "but", "if", "then", "than", "as", "it",
    "its", "this", "that", "these", "those", "i", "you", "we", "they",
    "he", "she", "what", "which", "who", "whom", "where", "when", "why",
    "how", "can", "could", "would", "should", "will", "shall", "may",
    "might", "must", "have", "has", "had", "my", "your", "our", "their",
    "about", "into", "through", "please", "tell", "explain", "give", "show",
    "me", "us", "them", "there", "here", "any", "all", "some", "more",
}



def tokenize(text: str):
    """Normalize words, including simple hyphen/underscore-separated terms."""
    return [
        token for token in re.findall(r"[a-z0-9]+", (text or "").lower())
        if token not in STOPWORDS and len(token) > 1
    ]


def split_text(text: str):
    """Split text into overlapping chunks, preferring paragraph/sentence boundaries."""
    text = re.sub(r"\s+", " ", (text or "")).strip()
    if not text:
        return []

    chunks = []
    start = 0
    length = len(text)
    while start < length:
        hard_end = min(start + CHUNK_SIZE, length)
        end = hard_end
        if hard_end < length:
            # Prefer a nearby sentence or whitespace boundary without creating tiny chunks.
            boundary = max(text.rfind(". ", start + CHUNK_SIZE // 2, hard_end),
                         text.rfind("; ", start + CHUNK_SIZE // 2, hard_end),
                         text.rfind(", ", start + CHUNK_SIZE // 2, hard_end))
            if boundary > start:
                end = boundary + 1
        piece = text[start:end].strip()
        if piece:
            chunks.append(piece)
        if end >= length:
            break
        start = max(start + 1, end - CHUNK_OVERLAP)
    return chunks



def extract_text(filename: str, content: bytes):
    filename_lower = (filename or "").lower()
    try:
        if filename_lower.endswith(".txt"):
            return content.decode("utf-8-sig", errors="replace")
        if filename_lower.endswith(".pdf"):
            pdf = PdfReader(io.BytesIO(content))
            return "\n".join(page.extract_text() or "" for page in pdf.pages)
        if filename_lower.endswith(".docx"):
            doc = Document(io.BytesIO(content))
            return "\n".join(paragraph.text for paragraph in doc.paragraphs)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Could not read document: {exc}")
    raise HTTPException(status_code=400, detail="Only PDF, DOCX, and TXT files are supported.")



def _bm25_scores(query_tokens, chunks):
    """Calculate BM25-style lexical relevance across the filtered chunk corpus."""
    if not query_tokens or not chunks:
        return []
    token_lists = [tokenize(chunk.get("text", "")) for chunk in chunks]
    lengths = [len(tokens) for tokens in token_lists]
    avg_length = (sum(lengths) / len(lengths)) if lengths else 0.0
    doc_count = len(chunks)
    document_frequency = Counter()
    term_counts = []
    for tokens in token_lists:
        counts = Counter(tokens)
        term_counts.append(counts)
        document_frequency.update(set(counts))

    k1, b = 1.5, 0.75
    scored = []
    query_unique = set(query_tokens)
    for index, chunk in enumerate(chunks):
        counts = term_counts[index]
        doc_len = lengths[index]
        score = 0.0
        for term in query_unique:
            tf = counts.get(term, 0)
            if not tf:
                continue
            df = document_frequency[term]
            idf = math.log(1 + (doc_count - df + 0.5) / (df + 0.5))
            denom = tf + k1 * (1 - b + b * (doc_len / avg_length if avg_length else 0))
            score += idf * (tf * (k1 + 1) / denom)
        raw_text = chunk.get("text", "").lower()
        phrase = " ".join(query_tokens)
        if phrase and phrase in raw_text:
            score += 1.5
        filename_tokens = set(tokenize(chunk.get("filename", "")))
        score += 0.15 * len(query_unique & filename_tokens)
        if score > 0:
            scored.append((score, chunk))
    scored.sort(key=lambda pair: pair[0], reverse=True)
    return scored



async def upload_document(file: UploadFile, owner_id: str):
    filename = file.filename or "document.txt"
    content = await file.read(MAX_FILE_SIZE + 1)
    if not content:
        raise HTTPException(status_code=400, detail="The file is empty.")
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, detail="Maximum file size is 10 MB.")


    text = extract_text(filename, content)
    chunks = split_text(text)
    if not chunks:
        raise HTTPException(status_code=400, detail="No readable text found in the document.")
    if len(chunks) > MAX_CHUNKS:
        raise HTTPException(status_code=400, detail="This document creates too many chunks. Use a smaller file.")


    now = datetime.now(timezone.utc)
    document_id = None
    try:
        result = documents.insert_one({
            "owner_id": owner_id,
            "filename": filename,
            "chunk_count": len(chunks),
            "created_at": now,
        })
        document_id = str(result.inserted_id)
        records = [
            {
                "owner_id": owner_id,
                "document_id": document_id,
                "filename": filename,
                "text": chunk,
                "keywords": tokenize(chunk),
            }
            for chunk in chunks
        ]
        chunks_collection.insert_many(records)
    except Exception as exc:
        # Roll back the document record if chunk insertion failed.
        if document_id:
            try:
                documents.delete_one({"_id": result.inserted_id, "owner_id": owner_id})
                chunks_collection.delete_many({"document_id": document_id, "owner_id": owner_id})
            except Exception:
                pass
        raise HTTPException(status_code=500, detail=f"Could not save document to database: {exc}")


    return {"document_id": document_id, "filename": filename, "chunk_count": len(chunks)}



async def find_relevant_chunks(question, owner_id, limit=4, document_ids=None):
    if not question or not question.strip() or (document_ids is not None and not document_ids):
        return []
    query_tokens = tokenize(question)
    if not query_tokens:
        return []

    search_filter = {"owner_id": owner_id}
    if document_ids is not None:
        search_filter["document_id"] = {"$in": document_ids}

    # Retrieve owner-scoped chunks only; old embedding fields are ignored.
    corpus = list(chunks_collection.find(search_filter, {"text": 1, "filename": 1, "document_id": 1}))
    scored = _bm25_scores(query_tokens, corpus)
    return [
        {
            "document_id": chunk.get("document_id"),
            "filename": chunk.get("filename", "Document"),
            "text": chunk.get("text", ""),
            "score": round(score, 5),
        }
        for score, chunk in scored[:max(1, min(limit, 10))]
    ]



def _split_sentences(text):
    """Split extracted text into reasonably complete sentences."""
    text = re.sub(r"\s+", " ", (text or "")).strip()
    if not text:
        return []
    # Keep common abbreviations from splitting sentences unnecessarily.
    text = re.sub(r"\b(Mr|Mrs|Ms|Dr|Prof|Inc|Ltd|e\.g|i\.e)\.", r"\1<ABBR>", text, flags=re.I)
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9“‘])", text)
    return [part.replace("<ABBR>", ".").strip(" \t\r\n•-") for part in parts if part.strip()]


def _normalize_sentence(sentence):
    sentence = re.sub(r"\s+", " ", sentence).strip()
    if not sentence:
        return ""
    # Improve readability without changing the extracted meaning.
    sentence = sentence[0].upper() + sentence[1:] if sentence[0].islower() else sentence
    if sentence[-1] not in ".!?":
        sentence += "."
    return sentence



def extractive_answer(question, relevant, max_sentences=5):
    """Create a readable, source-grounded answer without an LLM.



    Rank matching sentences, then include nearby sentences from the same source
    chunk when they provide context. This remains extractive: it never invents
    facts or connective explanations that are not present in the documents.
    """
    if not relevant:
        return ("I couldn't find information that answers this question in the " 
                "connected documents. Try rephrasing the question using terms "
                "that appear in your documents.")



    query_tokens = set(tokenize(question))
    if not query_tokens:
        return "Please ask a question using keywords from the connected documents."



    candidates = []
    seen = set()
    for chunk_rank, chunk in enumerate(relevant):
        sentences = _split_sentences(chunk.get("text", ""))
        sentence_tokens = [set(tokenize(sentence)) for sentence in sentences]
        for sentence_index, sentence in enumerate(sentences):
            tokens = sentence_tokens[sentence_index]
            overlap = query_tokens & tokens
            if not overlap or len(sentence) < 15:
                continue
            coverage = len(overlap) / max(len(query_tokens), 1)
            # Favor direct term matches and coverage, lightly discount very long lines.
            score = (len(overlap) * 2.0) + (coverage * 3.0) - (len(sentence) / 1800)
            normalized = sentence.lower()
            if normalized in seen:
                continue
            seen.add(normalized)
            candidates.append({
                "score": score,
                "chunk_rank": chunk_rank,
                "sentence_index": sentence_index,
                "sentence": sentence,
                "sentences": sentences,
                "sentence_tokens": sentence_tokens,
            })

    if not candidates:
        excerpt = relevant[0].get("text", "").strip()
        if not excerpt:
            return "I found a matching document, but it did not contain a readable text passage for this question."
        excerpt = excerpt[:900].strip()
        return "According to the connected document:\n" + _normalize_sentence(excerpt)



    candidates.sort(key=lambda item: item["score"], reverse=True)
    best = candidates[:min(3, max_sentences)]



    # Include short surrounding sentences to preserve definitions, conditions,
    # explanations, or follow-up details in the same source chunk.
    selected_by_chunk = {}
    for candidate in best:
        chunk_rank = candidate["chunk_rank"]
        selected_by_chunk.setdefault(chunk_rank, set()).add(candidate["sentence_index"])
        sentences = candidate["sentences"]
        idx = candidate["sentence_index"]
        for neighbor_idx in (idx - 1, idx + 1):
            if 0 <= neighbor_idx < len(sentences):
                neighbor = sentences[neighbor_idx]
                neighbor_tokens = candidate["sentence_tokens"][neighbor_idx]
                # Neighbor context is included when substantial and not clearly unrelated.
                if len(neighbor) >= 25 and (query_tokens & neighbor_tokens or len(neighbor_tokens) >= 5):
                    selected_by_chunk[chunk_rank].add(neighbor_idx)

    output_sentences = []
    output_seen = set()
    # Return in source order, grouping each chunk's context together.
    for chunk_rank in sorted(selected_by_chunk):
        chunk_candidates = [item for item in best if item["chunk_rank"] == chunk_rank]
        if not chunk_candidates:
            continue
        source_sentences = chunk_candidates[0]["sentences"]
        indices = sorted(selected_by_chunk[chunk_rank])
        for index in indices:
            if index >= len(source_sentences):
                continue
            sentence = _normalize_sentence(source_sentences[index])
            key = sentence.lower()
            if sentence and key not in output_seen:
                output_seen.add(key)
                output_sentences.append(sentence)

    if not output_sentences:
        output_sentences = [_normalize_sentence(best[0]["sentence"])]

    output_sentences = output_sentences[:max_sentences]
    return "According to the connected documents,\n\n" + " ".join(output_sentences)
