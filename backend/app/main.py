from uuid import UUID

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.generations import get_generation, list_generations, save_generation
from app.openai_tailor import TailorServiceError, generate_tailor_result
from app.schemas import (
    GenerateRequest,
    GenerateResponse,
    GenerationDetail,
    GenerationSummary,
    HealthResponse,
)

app = FastAPI(
    title="AI Resume Tailor API",
    description="Backend API for tailoring resumes to job descriptions.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://ai-resume-tailor-eta.vercel.app/",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

PREVIEW_LENGTH = 120


def _preview(text: str) -> str:
    trimmed = text.strip()
    if len(trimmed) <= PREVIEW_LENGTH:
        return trimmed
    return f"{trimmed[:PREVIEW_LENGTH].rstrip()}..."


@app.get("/health", response_model=HealthResponse)
async def health() -> HealthResponse:
    return HealthResponse(status="ok")


@app.post("/generate", response_model=GenerateResponse, response_model_by_alias=True)
async def generate(payload: GenerateRequest) -> GenerateResponse:
    resume = payload.resume.strip()
    job_description = payload.job_description.strip()

    if not resume or not job_description:
        raise HTTPException(
            status_code=422,
            detail="Both resume and jobDescription must contain non-empty text.",
        )

    try:
        result = await generate_tailor_result(resume, job_description)
        saved = save_generation(
            resume_text=resume,
            job_description=job_description,
            tailored_bullets=result.tailored_bullets,
            match_score=result.match_score,
            analysis=result.analysis,
        )
    except TailorServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    return GenerateResponse(
        id=saved["id"],
        bullet_points=saved["tailored_bullets"],
        match_score=saved["match_score"],
        analysis=saved["analysis"],
    )


@app.get("/history", response_model=list[GenerationSummary], response_model_by_alias=True)
async def history() -> list[GenerationSummary]:
    try:
        rows = list_generations()
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    return [
        GenerationSummary(
            id=row["id"],
            match_score=row["match_score"],
            created_at=row["created_at"],
            resume_preview=_preview(row["resume_text"]),
            job_description_preview=_preview(row["job_description"]),
        )
        for row in rows
    ]


@app.get(
    "/history/{generation_id}",
    response_model=GenerationDetail,
    response_model_by_alias=True,
)
async def history_detail(generation_id: UUID) -> GenerationDetail:
    try:
        row = get_generation(generation_id)
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    if row is None:
        raise HTTPException(status_code=404, detail="Generation not found.")

    return GenerationDetail(
        id=row["id"],
        resume_text=row["resume_text"],
        job_description=row["job_description"],
        tailored_bullets=row["tailored_bullets"],
        match_score=row["match_score"],
        analysis=row["analysis"],
        created_at=row["created_at"],
    )
