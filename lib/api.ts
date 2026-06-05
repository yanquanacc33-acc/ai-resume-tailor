import type { GenerateResponse, GenerationDetail, GenerationSummary } from "./types";

const getApiBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:8000";

const getErrorMessage = async (response: Response) => {
  try {
    const body = (await response.json()) as { detail?: string | { msg: string }[] };
    if (typeof body.detail === "string") {
      return body.detail;
    }
    if (Array.isArray(body.detail) && body.detail.length > 0) {
      return body.detail[0].msg;
    }
  } catch {
    // ignore parse errors
  }
  return `API request failed: ${response.status}`;
};

export const generateTailor = async (
  resume: string,
  jobDescription: string
): Promise<GenerateResponse> => {
  const response = await fetch(`${getApiBaseUrl()}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ resume, jobDescription }),
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return response.json() as Promise<GenerateResponse>;
};

const fetchFromApi = async <T>(path: string): Promise<T> => {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
};

export const getHistory = async (): Promise<GenerationSummary[]> => {
  return fetchFromApi<GenerationSummary[]>("/history");
};

export const getGeneration = async (id: string): Promise<GenerationDetail | null> => {
  const response = await fetch(`${getApiBaseUrl()}/history/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<GenerationDetail>;
};
