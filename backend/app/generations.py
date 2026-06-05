from typing import Any
from uuid import UUID

from app.db import get_supabase_client


def _row_to_dict(row: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": row["id"],
        "resume_text": row["resume_text"],
        "job_description": row["job_description"],
        "tailored_bullets": row["tailored_bullets"],
        "match_score": row["match_score"],
        "analysis": row["analysis"],
        "created_at": row["created_at"],
    }


def save_generation(
    *,
    resume_text: str,
    job_description: str,
    tailored_bullets: list[str],
    match_score: int,
    analysis: str,
) -> dict[str, Any]:
    client = get_supabase_client()
    payload = {
        "resume_text": resume_text,
        "job_description": job_description,
        "tailored_bullets": tailored_bullets,
        "match_score": match_score,
        "analysis": analysis,
    }

    response = client.table("generations").insert(payload).execute()
    if not response.data:
        raise RuntimeError("Failed to save generation to Supabase.")

    return _row_to_dict(response.data[0])


def list_generations() -> list[dict[str, Any]]:
    client = get_supabase_client()
    response = (
        client.table("generations")
        .select("id, match_score, created_at, resume_text, job_description")
        .order("created_at", desc=True)
        .execute()
    )

    return response.data or []


def get_generation(generation_id: UUID) -> dict[str, Any] | None:
    client = get_supabase_client()
    response = (
        client.table("generations")
        .select("*")
        .eq("id", str(generation_id))
        .execute()
    )

    if not response.data:
        return None

    return _row_to_dict(response.data[0])
