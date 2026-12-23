import { connection } from "next/server";

export default async function TelemetryStatistics() {
  await connection();

  await new Promise((r) => setTimeout(r, 1400));

  return (
    <div className="panel p-5">
      <h2 className="mb-4 font-bold">
        Live telemetry
      </h2>

      {[
        ["Temperature", "21.4 °C"],
        ["Velocity", "7.66 km/s"],
        ["Signal", "98.2%"],
        ["Energy", "94%"],
      ].map(([k, v]) => (
        <div
          className="mb-4 flex justify-between text-sm"
          key={k}
        >
          <span className="muted">{k}</span>

          <b className="text-cyan-200">{v}</b>
        </div>
      ))}
    </div>
  );
}