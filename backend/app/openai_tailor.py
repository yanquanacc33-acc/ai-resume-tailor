from openai import (
    APIConnectionError,
    APIStatusError,
    APITimeoutError,
    AsyncOpenAI,
    AuthenticationError,
    RateLimitError,
)

from app.config import get_settings
from app.tailor_schema import TailorLLMOutput

SYSTEM_PROMPT = """You are an expert resume coach. Given a candidate resume and a job description, tailor the resume for that role.

Return JSON with exactly these fields:
- tailored_bullets: array of 4-6 achievement-oriented bullet points tailored to the job description
- match_score: integer from 0 to 100 representing realistic fit for the role
- analysis: brief 2-4 sentence explanation of the score, key strengths, and gaps

Rules:
- Base bullet points on the resume; do not invent employers, titles, dates, or metrics
- Mirror important job description keywords only when supported by the resume
- Score should reflect skills, experience relevance, seniority fit, and keyword alignment
- Keep analysis concise, specific, and actionable"""


class TailorServiceError(Exception):
    """Raised when resume tailoring fails in a user-safe way."""


def _get_client() -> AsyncOpenAI:
    settings = get_settings()
    settings.validate_openai()
    return AsyncOpenAI(api_key=settings.openai_api_key)


async def generate_tailor_result(
    resume_text: str,
    job_description: str,
) -> TailorLLMOutput:
    settings = get_settings()
    client = _get_client()

    try:
        completion = await client.chat.completions.parse(
            model=settings.openai_model,
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {
                    "role": "user",
                    "content": (
                        f"Resume:\n{resume_text}\n\n"
                        f"Job Description:\n{job_description}"
                    ),
                },
            ],
            response_format=TailorLLMOutput,
            temperature=0.4,
        )
    except AuthenticationError as exc:
        raise TailorServiceError(
            "OpenAI authentication failed. Check server configuration."
        ) from exc
    except RateLimitError as exc:
        raise TailorServiceError(
            "OpenAI rate limit exceeded. Please try again later."
        ) from exc
    except APITimeoutError as exc:
        raise TailorServiceError(
            "OpenAI request timed out. Please try again."
        ) from exc
    except APIConnectionError as exc:
        raise TailorServiceError(
            "Could not connect to OpenAI. Please try again later."
        ) from exc
    except APIStatusError as exc:
        raise TailorServiceError(
            "OpenAI returned an error while generating results."
        ) from exc

    message = completion.choices[0].message

    if message.refusal:
        raise TailorServiceError(
            "The model declined to generate a response for this input."
        )

    if message.parsed is None:
        raise TailorServiceError("Failed to parse the model response.")

    return message.parsed
