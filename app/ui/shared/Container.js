export default function Container({ children, className = "" }) {
  return (
    <div className={`max-w-7xl w-full mx-auto flex flex-col ${className}`}>
      <div className="px-3 flex-1 flex flex-col">
        <div className="relative border-x border-border border-dashed flex-1">{children}</div>
      </div>
    </div>
  );
}