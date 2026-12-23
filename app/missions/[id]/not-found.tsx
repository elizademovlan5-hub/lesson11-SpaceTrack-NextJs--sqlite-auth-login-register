import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell py-24 text-center">
      <p className="eyebrow">
        404  Mission not found
      </p>

      <h1 className="mt-4 text-4xl font-bold">
        Unknown mission ID
      </h1>

      <p className="mt-3 muted">
        The requested mission does not exist in this mission registry.
      </p>

      <Link className="btn mt-7" href="/missions">
        Return to missions
      </Link>
    </main>
  );
}