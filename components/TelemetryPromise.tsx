"use client";

import { use } from "react";

type Reading = {
  temperature: string;
  signal: string;
};

export default function TelemetryPromise({
  reading,
}: {
  reading: Promise<Reading>;
}) {
  const data = use(reading);

  return (
    <div className="panel mt-5 grid grid-cols-2 gap-4 p-5">
      <div>
        <p className="text-xs muted">Temperature</p>
        <b className="text-xl text-cyan-200">
          {data.temperature}
        </b>
      </div>

      <div>
        <p className="text-xs muted">Signal</p>
        <b className="text-xl text-cyan-200">
          {data.signal}
        </b>
      </div>
    </div>
  );
}