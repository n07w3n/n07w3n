export default function ContactLine({ label, href, children, external = true }) {
  return (
    <div className="flex flex-wrap gap-x-3">
      <span className="w-20">{label}</span>
      <a
        href={href}
        {...(external && { target: "_blank" })}
        rel="noopener noreferrer"
        className="underline decoration-dashed underline-offset-4 hover:text-foreground"
      >
        {children}
      </a>
    </div>
  );
}