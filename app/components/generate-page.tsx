"use client";

import { useState } from "react";
import GenerateButton from "./generate-button";
import JobDescriptionInput from "./job-description-input";
import ResultCard from "./result-card";
import ResumeInput from "./resume-input";
import { generateTailor } from "@/lib/api";
import type { TailorResult } from "@/lib/types";

const GeneratePage = () => {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<TailorResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canGenerate =
    resume.trim().length > 0 && jobDescription.trim().length > 0 && !isLoading;

  const handleGenerate = async () => {
    if (!canGenerate) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const tailored = await generateTailor(resume, jobDescription);
      setResult(tailored);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while generating results. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <header className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            AI Resume Tailor
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Tailor your resume to any job
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Paste your resume and a job description. We&apos;ll suggest tailored
            bullet points and a match score.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-2">
          <ResumeInput value={resume} onChange={setResume} />
          <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />
        </section>

        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {canGenerate || isLoading
              ? "Ready to generate tailored suggestions."
              : "Add both a resume and job description to continue."}
          </p>
          <GenerateButton
            disabled={!canGenerate}
            isLoading={isLoading}
            onClick={handleGenerate}
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
          >
            {error}
          </div>
        )}

        {isLoading && (
          <div
            aria-live="polite"
            className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600 dark:border-indigo-900 dark:border-t-indigo-400" />
              <div>
                <p className="font-medium">Analyzing your resume</p>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  Matching keywords, drafting bullet points, and scoring fit...
                </p>
              </div>
            </div>
          </div>
        )}

        {result && !isLoading && <ResultCard result={result} />}
      </div>
    </div>
  );
};

export default GeneratePage;
