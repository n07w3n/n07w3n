export default function ContactLine({ label, href, children, external = true }) {
  return (
    <li className="flex flex-wrap gap-x-3">
      <span className="w-20">{label}</span>
      <a
        href={href}
        {...(external && { target: "_blank" })}
        rel="noopener noreferrer"
        className="underline decoration-dashed underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
      >
        {children}
      </a>
    </li>
  );
}
