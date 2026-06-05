from pydantic import BaseModel, Field, field_validator


class TailorLLMOutput(BaseModel):
    tailored_bullets: list[str] = Field(min_length=1)
    match_score: int = Field(ge=0, le=100)
    analysis: str = Field(min_length=1)

    @field_validator("tailored_bullets")
    @classmethod
    def validate_bullets(cls, bullets: list[str]) -> list[str]:
        cleaned = [bullet.strip() for bullet in bullets if bullet.strip()]
        if not cleaned:
            raise ValueError("tailored_bullets must contain at least one non-empty item.")
        return cleaned

    @field_validator("analysis")
    @classmethod
    def validate_analysis(cls, analysis: str) -> str:
        cleaned = analysis.strip()
        if not cleaned:
            raise ValueError("analysis must not be empty.")
        return cleaned
