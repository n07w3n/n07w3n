export default function Cross({ className = "" }) {
  return (
    <span aria-hidden className={`hidden pointer-events-none absolute z-10 size-[15px] ${className} lg:block`}>
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-border-strong/70" />
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border-strong/70" />
    </span>
  );
}
