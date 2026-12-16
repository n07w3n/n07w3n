export default function Cross({ className = "" }) {
  return (
    <span
      aria-hidden
      className={`hidden pointer-events-none absolute z-10 size-[15px] ${className} md:block`}
    >
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-neutral-400/80 dark:bg-neutral-600/60" />
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-neutral-400/80 dark:bg-neutral-600/60" />
    </span>
  );
}