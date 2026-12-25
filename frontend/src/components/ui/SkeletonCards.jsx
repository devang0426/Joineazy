// Grey placeholder cards in the shape of the real ones, while a page loads.
export default function SkeletonCards({ count = 3, className = "" }) {
  return (
    <div role="status" aria-label="Loading" className={`grid gap-4 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="cut-corner space-y-3 bg-surface p-5 motion-safe:animate-pulse md:p-6">
          <div className="h-4 w-1/4 bg-page" />
          <div className="h-6 w-3/4 bg-page" />
          <div className="h-3 w-full bg-page" />
        </div>
      ))}
    </div>
  );
}
