export function FormSkeleton({ fields = 6 }: { fields?: number }) {
  return (
    <div className="grid animate-pulse gap-6 sm:grid-cols-2" aria-busy="true" aria-label="Loading form">
      {Array.from({ length: fields }).map((_, i) => (
        <div key={i} className={i === fields - 1 ? "sm:col-span-2" : ""}>
          <div className="mb-2 h-4 w-28 bg-black/10" />
          <div className={`${i === fields - 1 ? "h-32" : "h-12"} bg-black/5`} />
        </div>
      ))}
      <div className="h-12 w-60 bg-orange/40" />
    </div>
  );
}
