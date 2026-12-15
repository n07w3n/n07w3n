export default function Tech({ children }) {
  return (
    <div className="cursor-default text-neutral-500 dark:text-neutral-400 border border-dashed border-neutral-300 hover:border-neutral-400/70 dark:border-neutral-900 dark:hover:border-neutral-800 bg-neutral-100/50 hover:bg-neutral-100 dark:bg-neutral-900/40 dark:hover:bg-neutral-900/60 py-1 px-2">
      {children}
    </div>
  );
}
