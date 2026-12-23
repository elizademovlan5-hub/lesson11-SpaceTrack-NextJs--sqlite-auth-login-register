import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";

import {
  getMissions,
  getCrew,
  getSatellites,
} from "@/lib/space-data";

import MissionCard from "@/components/MissionCard";
import Skeleton from "@/components/Skeleton";

async function ActiveMissions() {
  await connection();
  await new Promise((r) => setTimeout(r, 2000));

  const missions = (await getMissions())
    .filter((m) => m.status === "Active")
    .slice(0, 3);

  return (
    <div className="grid-cards">
      {missions.map((m) => (
        <MissionCard key={m.id} mission={m} />
      ))}
    </div>
  );
}

async function Astronauts() {
  await connection();
  await new Promise((r) => setTimeout(r, 3000));

  const crew = await getCrew();

  return (
    <div className="grid-cards">
      {crew.slice(0, 4).map((p) => (
        <div className="panel p-5" key={p.name}>
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-cyan-950 text-xl text-cyan-200">
            
          </div>

          <h3 className="font-bold">{p.name}</h3>

          <p className="mt-1 text-sm muted">
            {p.role} · {p.country}
          </p>

          <p className="mt-3 text-xs text-cyan-300">
            {p.agency}
          </p>
        </div>
      ))}
    </div>
  );
}

async function SatelliteInfo() {
  await connection();
  await new Promise((r) => setTimeout(r, 4000));

  const sats = await getSatellites();

  return (
    <div className="grid-cards">
      {sats.slice(0, 3).map((s) => (
        <div className="panel p-5" key={s.name}>
          <p className="eyebrow">Satellite network</p>

          <h3 className="mt-3 font-bold">
            {s.name}
          </h3>

          <p className="mt-1 text-sm muted">
            {s.orbit}
          </p>

          <p className="mt-4 text-xs text-emerald-300">
             {s.status}
          </p>
        </div>
      ))}
    </div>
  );
}

async function Telemetry() {
  await connection();
  await new Promise((r) => setTimeout(r, 6000));

  return (
    <div className="grid-cards">
      {[
        ["Core temperature", "21.4 °C"],
        ["Orbital velocity", "7.66 km/s"],
        ["Signal strength", "98.2%"],
        ["Power systems", "94%"],
      ].map(([a, b]) => (
        <div className="panel p-5" key={a}>
          <p className="text-sm muted">{a}</p>

          <p className="mt-3 text-2xl font-bold text-cyan-200">
            {b}
          </p>

          <p className="mt-2 text-xs text-emerald-300">
            Nominal
          </p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="shell py-12">
      <section className="panel relative overflow-hidden p-8 md:p-14">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1600)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative max-w-2xl">
          <p className="eyebrow">
            Mission control  Earth station 01
          </p>

          <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Explore beyond
            <br />
            <span className="text-cyan-300">
              the ordinary.
            </span>
          </h1>

          <p className="mt-5 max-w-xl leading-7 text-slate-300">
            A unified space mission platform to monitor spacecraft,
            discover missions and explore the people behind every
            journey.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn" href="/missions">
              Explore missions 
            </Link>

            <Link
              className="rounded-lg border border-slate-500 px-4 py-3 text-sm"
              href="/dashboard"
            >
              Open mission control
            </Link>
          </div>
        </div>
      </section>

      <section className="my-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["12", "MISSIONS TRACKED"],
          ["06", "ASTRONAUTS"],
          ["06", "SATELLITES"],
          ["04", "ACTIVE MISSIONS"],
        ].map(([v, l]) => (
          <div className="panel p-5" key={l}>
            <p className="text-3xl font-black text-cyan-200">
              {v}
            </p>

            <p className="mt-2 text-[10px] tracking-widest muted">
              {l}
            </p>
          </div>
        ))}
      </section>

      <section className="my-12">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="eyebrow">Live operations</p>
            <h2 className="mt-2 text-2xl font-bold">
              Active missions
            </h2>
          </div>

          <Link
            href="/missions"
            className="text-sm text-cyan-300"
          >
            All missions 
          </Link>
        </div>

        <Suspense fallback={<Skeleton />}>
          <ActiveMissions />
        </Suspense>
      </section>

      <section className="my-12">
        <div className="mb-5">
          <p className="eyebrow">Human spaceflight</p>
          <h2 className="mt-2 text-2xl font-bold">
            Astronauts
          </h2>
        </div>

        <Suspense fallback={<Skeleton count={4} />}>
          <Astronauts />
        </Suspense>
      </section>

      <section className="my-12">
        <div className="mb-5">
          <p className="eyebrow">Orbital infrastructure</p>
          <h2 className="mt-2 text-2xl font-bold">
            Satellite info
          </h2>
        </div>

        <Suspense fallback={<Skeleton />}>
          <SatelliteInfo />
        </Suspense>
      </section>

      <section className="my-12">
        <div className="mb-5">
          <p className="eyebrow">System monitor</p>
          <h2 className="mt-2 text-2xl font-bold">
            Telemetry snapshot
          </h2>
        </div>

        <Suspense fallback={<Skeleton count={4} />}>
          <Telemetry />
        </Suspense>
      </section>
    </main>
  );
}