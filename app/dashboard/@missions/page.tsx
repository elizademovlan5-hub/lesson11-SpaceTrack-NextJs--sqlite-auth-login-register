import { getMissions } from "@/lib/space-data";

export default async function MissionSlot() {
  const ms = (await getMissions()).filter(
    (m) => m.status === "Active"
  );

  return (
    <div className="panel p-5">
      <h2 className="mb-4 font-bold">
        Active missions
      </h2>

      {ms.slice(0, 4).map((m) => (
        <div className="mb-4" key={m.id}>
          <div className="flex justify-between gap-2 text-xs">
            <span>{m.name}</span>
            <span>{m.progress}%</span>
          </div>

          <div className="progress mt-2">
            <span
              style={{
                width: `${m.progress}`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}