import { getSatellites } from "@/lib/space-data";
import SectionTitle from "@/components/SectionTitle";

export default async function Satellites() {
  const sats = await getSatellites();

  return (
    <main className="shell py-12">
      <SectionTitle
        eyebrow="Orbital infrastructure"
        title="Satellite network"
        description="A snapshot of the spacecraft and observation platforms in the SpaceTrack registry."
      />

      <div className="grid-cards">
        {sats.map((s) => (
          <article className="panel p-6" key={s.name}>
            <p className="eyebrow">Satellite asset</p>

            <h2 className="mt-3 text-xl font-bold">
              {s.name}
            </h2>

            <p className="mt-2 text-sm muted">
              {s.orbit}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-slate-700 pt-4 text-sm">
              <span>{s.country}</span>

              <span
                className={
                  s.status === "Operational"
                    ? "text-emerald-300"
                    : "text-amber-300"
                }
              >
                 {s.status}
              </span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}