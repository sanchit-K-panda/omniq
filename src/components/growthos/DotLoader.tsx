export function DotLoader() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-black" />
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-black [animation-delay:0.15s]" />
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-black [animation-delay:0.3s]" />
    </span>
  );
}
