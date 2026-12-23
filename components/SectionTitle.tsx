export default function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-7">
      <p className="eyebrow">{eyebrow}</p>

      <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h1>

      {description && (
        <p className="mt-2 max-w-2xl text-sm muted">
          {description}
        </p>
      )}
    </div>
  );
}