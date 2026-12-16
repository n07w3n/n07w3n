export default function Header({ children }) {
  return (
    <header className="border-t border-b border-dashed border-neutral-300 dark:border-neutral-900">
      <div className="mx-3 border-l border-r border-dashed border-neutral-300 dark:border-neutral-900 p-4 md:max-w-7xl md:mx-auto md:p-6">
        {children}
      </div>
    </header>
  );
}