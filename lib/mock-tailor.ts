import type { TailorResult } from "./types";

const STOP_WORDS = new Set([
  "the",
  "a",
  "an",
  "and",
  "or",
  "to",
  "in",
  "for",
  "of",
  "with",
  "on",
  "at",
  "by",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "have",
  "has",
  "had",
  "do",
  "does",
  "did",
  "will",
  "would",
  "could",
  "should",
  "may",
  "might",
  "must",
  "shall",
  "can",
  "need",
  "you",
  "your",
  "we",
  "our",
  "they",
  "their",
  "this",
  "that",
  "these",
  "those",
  "it",
  "its",
  "as",
  "from",
  "about",
  "into",
  "through",
  "during",
  "before",
  "after",
  "above",
  "below",
  "between",
  "under",
  "again",
  "further",
  "then",
  "once",
  "here",
  "there",
  "when",
  "where",
  "why",
  "how",
  "all",
  "each",
  "few",
  "more",
  "most",
  "other",
  "some",
  "such",
  "no",
  "nor",
  "not",
  "only",
  "own",
  "same",
  "so",
  "than",
  "too",
  "very",
  "just",
  "work",
  "working",
  "role",
  "team",
  "company",
  "experience",
  "years",
  "year",
]);

const normalize = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9\s]/g, " ");

const getKeywords = (text: string) => {
  const words = normalize(text)
    .split(/\s+/)
    .filter((word) => word.length > 3 && !STOP_WORDS.has(word));

  return [...new Set(words)];
};

const pickKeywords = (keywords: string[], count: number) =>
  keywords.slice(0, count);

const buildBulletPoints = (keywords: string[]) => {
  const [primary, secondary, tertiary] = pickKeywords(keywords, 3);
  const focus = primary ?? "cross-functional collaboration";
  const skill = secondary ?? "modern tooling";
  const domain = tertiary ?? "business outcomes";

  return [
    `Led initiatives that strengthened ${focus}, aligning deliverables with role priorities and measurable impact.`,
    `Applied ${skill} to improve workflow efficiency, quality, and team velocity across key projects.`,
    `Partnered with stakeholders to translate requirements into outcomes that support ${domain} goals.`,
    `Documented results with clear metrics, highlighting contributions most relevant to this position.`,
    `Continuously refined approach based on feedback, keeping experience tightly matched to job expectations.`,
  ];
};

const buildAnalysis = (matchScore: number, matched: string[], missing: string[]) => {
  if (matchScore >= 85) {
    return `Strong alignment overall. Your background already reflects many core requirements${
      matched.length > 0 ? `, especially around ${matched.slice(0, 3).join(", ")}` : ""
    }. Focus the final version on quantifying impact and mirroring the job description's phrasing.`;
  }

  if (matchScore >= 65) {
    return `Solid foundation with room to tailor further. You show relevant signals${
      matched.length > 0 ? ` in areas like ${matched.slice(0, 3).join(", ")}` : ""
    }, but the posting also emphasizes ${
      missing.length > 0 ? missing.slice(0, 3).join(", ") : "additional technical and leadership themes"
    }. Reword bullets to surface those strengths more directly.`;
  }

  return `Your resume covers transferable experience, but keyword overlap with this posting is limited${
    missing.length > 0 ? `. Prioritize language around ${missing.slice(0, 3).join(", ")}` : ""
  } and reframe achievements to better match the role's stated priorities.`;
};

export const generateMockTailorResult = async (
  resume: string,
  jobDescription: string
): Promise<TailorResult> => {
  await new Promise((resolve) => setTimeout(resolve, 1800));

  const jobKeywords = getKeywords(jobDescription);
  const resumeKeywords = new Set(getKeywords(resume));
  const matched = jobKeywords.filter((keyword) => resumeKeywords.has(keyword));
  const missing = jobKeywords.filter((keyword) => !resumeKeywords.has(keyword));

  const overlapRatio =
    jobKeywords.length === 0 ? 0.5 : matched.length / jobKeywords.length;
  const matchScore = Math.min(
    95,
    Math.max(48, Math.round(52 + overlapRatio * 43))
  );

  return {
    bulletPoints: buildBulletPoints(
      jobKeywords.length > 0 ? jobKeywords : ["leadership", "execution", "impact"]
    ),
    matchScore,
    analysis: buildAnalysis(matchScore, matched, missing),
  };
};
