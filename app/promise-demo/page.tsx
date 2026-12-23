import { Suspense } from "react";
import TelemetryPromise from "@/components/TelemetryPromise";

async function getReading() {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    temperature: "21.4 °C",
    signal: "98.2%",
  };
}

export default function PromiseDemo() {
  const reading = getReading();

  return (
    <main className="shell py-12">
      <p className="eyebrow">React use() demonstration</p>

      <h1 className="mt-2 text-3xl font-bold">
        Promise telemetry
      </h1>

      <p className="mt-2 text-sm muted">
        A Promise is passed from a Server Component and read with React
        use inside a Suspense boundary.
      </p>

      <Suspense
        fallback={
          <div className="panel mt-5 h-28 animate-pulse" />
        }
      >
        <TelemetryPromise reading={reading} />
      </Suspense>
    </main>
  );
}