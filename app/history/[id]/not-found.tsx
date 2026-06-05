import DetailPageNav from "@/app/components/detail-page-nav";

const HistoryNotFound = () => {
  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-20 sm:px-6 lg:px-8">
        <DetailPageNav />
        <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h1 className="text-2xl font-semibold">Generation not found</h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            This saved generation may have been removed or the link is invalid.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HistoryNotFound;
