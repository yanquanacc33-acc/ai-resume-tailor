type GenerateButtonProps = {
  disabled: boolean;
  isLoading: boolean;
  onClick: () => void;
};

const GenerateButton = ({ disabled, isLoading, onClick }: GenerateButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-zinc-500 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-500"
    >
      {isLoading ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          Generating...
        </>
      ) : (
        "Generate tailored resume"
      )}
    </button>
  );
};

export default GenerateButton;
