import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getMission, getMissions } from "@/lib/space-data";
import Skeleton from "@/components/Skeleton";
import Link from "next/link";

async function Crew({ names }: { names: string[] }) {
  await new Promise((r) => setTimeout(r, 1200));

  return (
    <div className="flex flex-wrap gap-2">
      {names.map((n) => (
        <span className="tag" key={n}>
          {n}
        </span>
      ))}
    </div>
  );
}

async function Updates() {
  await new Promise((r) => setTimeout(r, 1800));

  return (
    <ul className="space-y-3 text-sm muted">
      <li>1. Mission systems check completed successfully.</li>
      <li>2. Navigation telemetry is within expected parameters.</li>
      <li>3. Flight operations team confirmed next milestone.</li>
    </ul>
  );
}

async function Related({ id }: { id: string }) {
  const all = await getMissions();

  return (
    <div className="flex flex-wrap gap-2">
      {all
        .filter((m) => m.id !== id)
        .slice(0, 3)
        .map((m) => (
          <Link
            className="tag"
            key={m.id}
            href={`/missions/${m.id}`}
          >
            {m.name}
          </Link>
        ))}
    </div>
  );
}

export default async function MissionDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const m = await getMission(id);

  if (!m) {
    notFound();
  }

  return (
    <main className="shell py-12">
      <Link
        href="/missions"
        className="text-sm text-cyan-300"
      >
        All missions
      </Link>

      <div className="panel mt-5 overflow-hidden">
        <div
          className="h-64 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(0deg,#0b1528,transparent),url(${m.image})`,
          }}
        />

        <div className="p-7 md:p-10">
          <p className="eyebrow">
            Mission profile · {m.status}
          </p>

          <h1 className="mt-3 text-4xl font-black">
            {m.name}
          </h1>

          <p className="mt-3 max-w-3xl leading-7 muted">
            {m.description}
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div>
              <p className="text-xs muted">
                Launch / mission date
              </p>
              <b>{m.date}</b>
            </div>

            <div>
              <p className="text-xs muted">
                Destination
              </p>
              <b>{m.destination}</b>
            </div>

            <div>
              <p className="text-xs muted">
                Spacecraft
              </p>
              <b>{m.vehicle}</b>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between text-sm">
              <b>Mission progress</b>
              <b>{m.progress}%</b>
            </div>

            <div className="progress mt-3">
              <span
                style={{
                  width: `${m.progress}`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <section className="panel p-6">
          <h2 className="mb-4 text-lg font-bold">
            Crew manifest
          </h2>

          <Suspense fallback={<Skeleton count={1} />}>
            <Crew names={m.crew} />
          </Suspense>
        </section>

        <section className="panel p-6">
          <h2 className="mb-4 text-lg font-bold">
            Mission updates
          </h2>

          <Suspense
            fallback={<p className="muted">Loading updates…</p>}
          >
            <Updates />
          </Suspense>
        </section>

        <section className="panel p-6">
          <h2 className="mb-4 text-lg font-bold">
            Related missions
          </h2>

          <Suspense
            fallback={<p className="muted">Loading missions…</p>}
          >
            <Related id={m.id} />
          </Suspense>
        </section>
      </div>
    </main>
  );
}