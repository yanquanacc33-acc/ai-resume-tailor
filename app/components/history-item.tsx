import Link from "next/link";
import type { GenerationSummary } from "@/lib/types";
import { formatGenerationDate } from "@/lib/format";
import MatchScoreBadge from "./match-score-badge";

type HistoryItemProps = {
  item: GenerationSummary;
};

const HistoryItem = ({ item }: HistoryItemProps) => {
  return (
    <Link
      href={`/history/${item.id}`}
      className="group block rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-700"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <time
            dateTime={item.createdAt}
            className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
          >
            {formatGenerationDate(item.createdAt)}
          </time>
          <p className="line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {item.jobDescriptionPreview}
          </p>
          <span className="inline-flex text-sm font-medium text-indigo-600 transition group-hover:text-indigo-500 dark:text-indigo-400 dark:group-hover:text-indigo-300">
            View details →
          </span>
        </div>
        <MatchScoreBadge score={item.matchScore} />
      </div>
    </Link>
  );
};

export default HistoryItem;
