type MatchScoreProps = {
  score: number;
};

const getScoreColor = (score: number) => {
  if (score >= 85) return "text-emerald-600 dark:text-emerald-400";
  if (score >= 65) return "text-amber-600 dark:text-amber-400";
  return "text-rose-600 dark:text-rose-400";
};

const getScoreRingColor = (score: number) => {
  if (score >= 85) return "stroke-emerald-500";
  if (score >= 65) return "stroke-amber-500";
  return "stroke-rose-500";
};

const MatchScore = ({ score }: MatchScoreProps) => {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          className="stroke-zinc-200 dark:stroke-zinc-800"
          strokeWidth="8"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          className={getScoreRingColor(score)}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute text-center">
        <p className={`text-3xl font-semibold tabular-nums ${getScoreColor(score)}`}>
          {score}
        </p>
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          Match
        </p>
      </div>
    </div>
  );
};

export default MatchScore;
