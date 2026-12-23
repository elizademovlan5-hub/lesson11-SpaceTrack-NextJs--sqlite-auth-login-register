"use client";

import { useMemo, useState } from "react";
import MissionCard from "@/components/MissionCard";
import type { Mission } from "@/types/space";

export default function MissionExplorer({
  missions,
}: {
  missions: Mission[];
}) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(
    () =>
      missions
        .filter(
          (m) =>
            m.name.toLowerCase().includes(q.toLowerCase()) &&
            (status === "All" || m.status === status)
        )
        .sort((a, b) =>
          sort === "newest"
            ? b.date.localeCompare(a.date)
            : a.date.localeCompare(b.date)
        ),
    [missions, q, status, sort]
  );

  return (
    <>
      <div className="panel mb-6 grid gap-3 p-4 md:grid-cols-3">
        <input
          className="field"
          placeholder="Search mission name..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <select
          className="field"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>All</option>
          <option>Active</option>
          <option>Planned</option>
          <option>Completed</option>
        </select>

        <select
          className="field"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="newest">Date: newest first</option>
          <option value="oldest">Date: oldest first</option>
        </select>
      </div>

      <p className="mb-4 text-sm muted">
        {filtered.length} missions found
      </p>

      <div className="grid-cards">
        {filtered.map((m) => (
          <MissionCard key={m.id} mission={m} />
        ))}
      </div>
    </>
  );
}