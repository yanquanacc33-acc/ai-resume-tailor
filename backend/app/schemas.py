from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class GenerateRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    resume: str = Field(min_length=1)
    job_description: str = Field(alias="jobDescription", min_length=1)


class TailorResult(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    bullet_points: list[str] = Field(serialization_alias="bulletPoints")
    match_score: int = Field(serialization_alias="matchScore", ge=0, le=100)
    analysis: str


class GenerateResponse(TailorResult):
    id: UUID


class HealthResponse(BaseModel):
    status: str


class GenerationSummary(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: UUID
    match_score: int = Field(serialization_alias="matchScore", ge=0, le=100)
    created_at: datetime = Field(serialization_alias="createdAt")
    resume_preview: str = Field(serialization_alias="resumePreview")
    job_description_preview: str = Field(serialization_alias="jobDescriptionPreview")


class GenerationDetail(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: UUID
    resume_text: str = Field(serialization_alias="resumeText")
    job_description: str = Field(serialization_alias="jobDescription")
    tailored_bullets: list[str] = Field(serialization_alias="tailoredBullets")
    match_score: int = Field(serialization_alias="matchScore", ge=0, le=100)
    analysis: str
    created_at: datetime = Field(serialization_alias="createdAt")
