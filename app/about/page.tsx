import SectionTitle from "@/components/SectionTitle";

export default function About() {
  return (
    <main className="shell py-12">
      <SectionTitle
        eyebrow="About the platform"
        title="SpaceTrack mission control"
        description="An educational Next.js platform that demonstrates modern routing, streaming, caching and authentication patterns."
      />

      <div className="panel max-w-3xl p-7 leading-8 muted">
        <p>
          SpaceTrack brings mission records, astronaut profiles, satellite
          status and simulated telemetry into one responsive interface.
        </p>

        <p className="mt-4">
          The project demonstrates independent async Server Components,
          Suspense boundaries, route-level loading and error states,
          Parallel Routes, Cache Components and Partial Prerendering.
        </p>

        <p className="mt-4">
          Account registration and login use a local SQLite database.
          Mission and telemetry information is simulated for learning
          purposes and is not live spacecraft data.
        </p>
      </div>
    </main>
  );
}