type MatchScoreBadgeProps = {
  score: number;
};

const getScoreStyles = (score: number) => {
  if (score >= 85) {
    return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300";
  }
  if (score >= 65) {
    return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300";
  }
  return "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300";
};

const MatchScoreBadge = ({ score }: MatchScoreBadgeProps) => {
  return (
    <div
      className={`inline-flex min-w-[4.5rem] flex-col items-center rounded-xl border px-3 py-2 text-center ${getScoreStyles(score)}`}
    >
      <span className="text-xl font-semibold tabular-nums leading-none">{score}</span>
      <span className="mt-1 text-[10px] font-medium uppercase tracking-wide opacity-80">
        Match
      </span>
    </div>
  );
};

export default MatchScoreBadge;
