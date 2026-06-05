import Link from "next/link";
import { getHistory } from "@/lib/api";
import type { GenerationSummary } from "@/lib/types";
import HistoryList from "@/app/components/history-list";

export const dynamic = "force-dynamic";

const HistoryPage = async () => {
  let items: GenerationSummary[] = [];
  let error: string | null = null;

  try {
    items = await getHistory();
  } catch {
    error = "Could not load history. Make sure the backend is running.";
  }

  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <header className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            History
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Saved generations
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Browse previously tailored resumes stored in Supabase.
          </p>
        </header>

        {error ? (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
          >
            {error}
          </div>
        ) : (
          <HistoryList items={items} />
        )}

        <div>
          <Link
            href="/"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            ← Back to Generate
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
