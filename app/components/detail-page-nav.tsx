import Link from "next/link";

const DetailPageNav = () => {
  return (
    <nav className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <Link
        href="/history"
        className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
      >
        ← Back to History
      </Link>
      <span className="hidden text-zinc-300 sm:inline dark:text-zinc-700">|</span>
      <Link
        href="/"
        className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
      >
        Generate new →
      </Link>
    </nav>
  );
};

export default DetailPageNav;
