import Link from "next/link";
import type { Mission } from "@/types/space";

export default function MissionCard({
  mission,
}: {
  mission: Mission;
}) {
  return (
    <article className="panel overflow-hidden">
      <div
        className="h-36 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(0deg,rgba(7,16,31,.8),transparent),url(${mission.image})`,
        }}
      />

      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="tag">{mission.status}</span>
          <span className="text-xs muted">{mission.date}</span>
        </div>

        <h3 className="mt-3 text-lg font-bold">
          {mission.name}
        </h3>

        <p className="mt-1 text-sm muted">
          {mission.destination}
        </p>

        <div className="mt-4 flex justify-between text-xs">
          <span className="muted">Mission progress</span>
          <b>{mission.progress}</b>
        </div>

        <div className="progress mt-2">
          <span
            style={{
              width: `${mission.progress}`,
            }}
          />
        </div>

        <Link
          href={`/missions/${mission.id}`}
          className="mt-5 inline-block text-sm font-semibold text-cyan-300"
        >
          View details
        </Link>
      </div>
    </article>
  );
}