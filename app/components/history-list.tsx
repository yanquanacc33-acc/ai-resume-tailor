import type { GenerationSummary } from "@/lib/types";
import HistoryItem from "./history-item";

type HistoryListProps = {
  items: GenerationSummary[];
};

const HistoryList = ({ items }: HistoryListProps) => {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold">No generations yet</h2>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Tailor a resume on the Generate page and your saved results will appear
          here.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.id}>
          <HistoryItem item={item} />
        </li>
      ))}
    </ul>
  );
};

export default HistoryList;
