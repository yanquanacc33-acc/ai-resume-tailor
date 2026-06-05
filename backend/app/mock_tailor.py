import asyncio
import re

STOP_WORDS = {
    "the", "a", "an", "and", "or", "to", "in", "for", "of", "with", "on", "at", "by",
    "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do",
    "does", "did", "will", "would", "could", "should", "may", "might", "must", "shall",
    "can", "need", "you", "your", "we", "our", "they", "their", "this", "that", "these",
    "those", "it", "its", "as", "from", "about", "into", "through", "during", "before",
    "after", "above", "below", "between", "under", "again", "further", "then", "once",
    "here", "there", "when", "where", "why", "how", "all", "each", "few", "more", "most",
    "other", "some", "such", "no", "nor", "not", "only", "own", "same", "so", "than",
    "too", "very", "just", "work", "working", "role", "team", "company", "experience",
    "years", "year",
}


def _normalize(text: str) -> str:
    return re.sub(r"[^a-z0-9\s]", " ", text.lower())


def _get_keywords(text: str) -> list[str]:
    words = [
        word
        for word in _normalize(text).split()
        if len(word) > 3 and word not in STOP_WORDS
    ]
    return list(dict.fromkeys(words))


def _build_bullet_points(keywords: list[str]) -> list[str]:
    primary = keywords[0] if len(keywords) > 0 else "cross-functional collaboration"
    secondary = keywords[1] if len(keywords) > 1 else "modern tooling"
    domain = keywords[2] if len(keywords) > 2 else "business outcomes"

    return [
        f"Led initiatives that strengthened {primary}, aligning deliverables with role priorities and measurable impact.",
        f"Applied {secondary} to improve workflow efficiency, quality, and team velocity across key projects.",
        f"Partnered with stakeholders to translate requirements into outcomes that support {domain} goals.",
        "Documented results with clear metrics, highlighting contributions most relevant to this position.",
        "Continuously refined approach based on feedback, keeping experience tightly matched to job expectations.",
    ]


def _build_analysis(match_score: int, matched: list[str], missing: list[str]) -> str:
    if match_score >= 85:
        matched_text = (
            f", especially around {', '.join(matched[:3])}" if matched else ""
        )
        return (
            "Strong alignment overall. Your background already reflects many core "
            f"requirements{matched_text}. Focus the final version on quantifying impact "
            "and mirroring the job description's phrasing."
        )

    if match_score >= 65:
        matched_text = (
            f" in areas like {', '.join(matched[:3])}" if matched else ""
        )
        missing_text = (
            ", ".join(missing[:3])
            if missing
            else "additional technical and leadership themes"
        )
        return (
            "Solid foundation with room to tailor further. You show relevant signals"
            f"{matched_text}, but the posting also emphasizes {missing_text}. "
            "Reword bullets to surface those strengths more directly."
        )

    missing_text = (
        f". Prioritize language around {', '.join(missing[:3])}" if missing else ""
    )
    return (
        "Your resume covers transferable experience, but keyword overlap with this "
        f"posting is limited{missing_text} and reframe achievements to better match "
        "the role's stated priorities."
    )


async def generate_mock_tailor_result(resume: str, job_description: str) -> dict:
    await asyncio.sleep(1.8)

    job_keywords = _get_keywords(job_description)
    resume_keywords = set(_get_keywords(resume))
    matched = [keyword for keyword in job_keywords if keyword in resume_keywords]
    missing = [keyword for keyword in job_keywords if keyword not in resume_keywords]

    overlap_ratio = 0.5 if not job_keywords else len(matched) / len(job_keywords)
    match_score = min(95, max(48, round(52 + overlap_ratio * 43)))

    keywords = job_keywords if job_keywords else ["leadership", "execution", "impact"]

    return {
        "bulletPoints": _build_bullet_points(keywords),
        "matchScore": match_score,
        "analysis": _build_analysis(match_score, matched, missing),
    }
