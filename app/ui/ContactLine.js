export default function ContactLine({ label, href, children, external = true }) {
  return (
    <li className="flex flex-wrap gap-x-3">
      <span className="text-neutral-500 w-20">{label}</span>
      <a
        href={href}
        {...(external && { target: "_blank" })}
        rel="noopener noreferrer"
        className="underline decoration-dashed underline-offset-4 text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
      >
        {children}
      </a>
    </li>
  );
}
