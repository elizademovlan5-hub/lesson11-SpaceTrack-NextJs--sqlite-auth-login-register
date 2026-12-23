import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

export default async function DashboardLayout({
  children,
  missions,
  crew,
  statistics,
}: {
  children: ReactNode;
  missions: ReactNode;
  crew: ReactNode;
  statistics: ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="shell py-10">
      <p className="eyebrow">
        Operations center
      </p>

      <h1 className="mt-2 text-3xl font-black">
        Mission Control
      </h1>

      <nav className="my-6 flex flex-wrap gap-3">
        <Link className="btn" href="/dashboard">
          Overview
        </Link>

        <Link
          className="rounded-lg border border-slate-600 px-4 py-3 text-sm"
          href="/dashboard/telemetry"
        >
          Telemetry
        </Link>
      </nav>

      {children}

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <section>
          {missions}
        </section>

        <section>
          {crew}
        </section>

        <section>
          {statistics}
        </section>
      </div>
    </main>
  );
}