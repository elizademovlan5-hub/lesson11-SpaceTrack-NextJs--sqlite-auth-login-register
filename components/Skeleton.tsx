export default function Skeleton({
  count = 3,
}: {
  count?: number;
}) {
  return (
    <div className="grid-cards">
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="panel h-48 animate-pulse bg-slate-900/70"
        />
      ))}
    </div>
  );
}