type JobDescriptionInputProps = {
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
};

const JobDescriptionInput = ({
  value,
  onChange,
  readOnly = false,
}: JobDescriptionInputProps) => {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
        Job description
      </span>
      <textarea
        value={value}
        onChange={
          readOnly ? undefined : (event) => onChange?.(event.target.value)
        }
        readOnly={readOnly}
        placeholder="Paste the job description here..."
        rows={14}
        className={`min-h-[280px] w-full resize-y rounded-xl border border-zinc-200 px-4 py-3 text-sm leading-relaxed shadow-sm outline-none transition dark:border-zinc-800 ${
          readOnly
            ? "cursor-default bg-zinc-50 text-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-300"
            : "bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 dark:bg-zinc-900 dark:focus:border-indigo-500"
        }`}
      />
    </label>
  );
};

export default JobDescriptionInput;
