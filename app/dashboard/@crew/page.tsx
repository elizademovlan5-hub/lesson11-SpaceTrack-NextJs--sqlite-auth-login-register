import { getCrew } from "@/lib/space-data";

export default async function CrewSlot() {
  const crew = await getCrew();

  return (
    <div className="panel p-5">
      <h2 className="mb-4 font-bold">
        Crew assignments
      </h2>

      {crew.slice(0, 4).map((c) => (
        <div
          className="mb-3 border-b border-slate-800 pb-3"
          key={c.name}
        >
          <p className="text-sm font-semibold">
            {c.name}
          </p>

          <p className="text-xs muted">
            {c.role}
          </p>
        </div>
      ))}
    </div>
  );
}