import { notFound } from "next/navigation";
import { getGeneration } from "@/lib/api";
import DetailPageNav from "@/app/components/detail-page-nav";
import GenerationDetailView from "@/app/components/generation-detail-view";

export const dynamic = "force-dynamic";

type HistoryDetailPageProps = {
  params: Promise<{ id: string }>;
};

const HistoryDetailPage = async ({ params }: HistoryDetailPageProps) => {
  const { id } = await params;
  let generation = null;
  let error: string | null = null;

  try {
    generation = await getGeneration(id);
  } catch {
    error = "Could not load this generation. Make sure the backend is running.";
  }

  if (!error && !generation) {
    notFound();
  }

  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {error ? (
          <>
            <DetailPageNav />
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
            >
              {error}
            </div>
          </>
        ) : (
          generation && <GenerationDetailView generation={generation} />
        )}
      </div>
    </div>
  );
};

export default HistoryDetailPage;
