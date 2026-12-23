import { getCrew } from "@/lib/space-data";
import SectionTitle from "@/components/SectionTitle";

export default async function Astronauts() {
  const crew = await getCrew();

  return (
    <main className="shell py-12">
      <SectionTitle
        eyebrow="Human spaceflight"
        title="Astronaut directory"
        description="Meet the specialists and explorers supporting missions across the programme."
      />

      <div className="grid-cards">
        {crew.map((p, i) => (
          <article className="panel p-6" key={p.name}>
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-cyan-950 text-2xl text-cyan-200">
              {String(i + 1).padStart(2, "0")}
            </div>

            <h2 className="mt-5 text-xl font-bold">
              {p.name}
            </h2>

            <p className="mt-1 text-sm text-cyan-300">
              {p.role}
            </p>

            <div className="mt-5 border-t border-slate-700 pt-4 text-sm muted">
              <p>{p.country}</p>
              <p className="mt-1">{p.agency}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}