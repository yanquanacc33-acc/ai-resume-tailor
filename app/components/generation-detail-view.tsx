import type { GenerationDetail } from "@/lib/types";
import { formatGenerationDate } from "@/lib/format";
import DetailPageNav from "./detail-page-nav";
import JobDescriptionInput from "./job-description-input";
import MatchScore from "./match-score";
import ResumeInput from "./resume-input";

type GenerationDetailViewProps = {
  generation: GenerationDetail;
};

const GenerationDetailView = ({ generation }: GenerationDetailViewProps) => {
  return (
    <div className="space-y-8">
      <DetailPageNav />

      <header className="flex flex-col gap-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Generation detail
          </p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Saved tailored result
          </h1>
          <time
            dateTime={generation.createdAt}
            className="block text-sm text-zinc-500 dark:text-zinc-400"
          >
            Created {formatGenerationDate(generation.createdAt)}
          </time>
        </div>
        <MatchScore score={generation.matchScore} />
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <ResumeInput value={generation.resumeText} readOnly />
        <JobDescriptionInput value={generation.jobDescription} readOnly />
      </section>

      <section className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
            Analysis
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {generation.analysis}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
            Tailored bullet points
          </h2>
          <ul className="mt-3 space-y-3">
            {generation.tailoredBullets.map((bullet, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm leading-relaxed dark:border-zinc-800 dark:bg-zinc-950/60"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {index + 1}
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DetailPageNav />
    </div>
  );
};

export default GenerationDetailView;
