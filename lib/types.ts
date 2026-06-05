export type TailorResult = {
  bulletPoints: string[];
  matchScore: number;
  analysis: string;
};

export type GenerateResponse = TailorResult & {
  id: string;
};

export type GenerationSummary = {
  id: string;
  matchScore: number;
  createdAt: string;
  resumePreview: string;
  jobDescriptionPreview: string;
};

export type GenerationDetail = {
  id: string;
  resumeText: string;
  jobDescription: string;
  tailoredBullets: string[];
  matchScore: number;
  analysis: string;
  createdAt: string;
};
