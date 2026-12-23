import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpaceTrack | Mission Control",
  description: "Space mission control platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-[#1c2d49] bg-[#050b18]/80">
          <div className="shell flex min-h-[76px] items-center justify-between gap-5">
            <Link
              href="/"
              className="text-xl font-black tracking-wide"
            >
              SPACE
              <span className="text-cyan-300">TRACK</span>
            </Link>

            <nav className="desktop-nav flex flex-wrap items-center gap-6">
              <Link className="navlink" href="/missions">
                Missions
              </Link>

              <Link className="navlink" href="/astronauts">
                Astronauts
              </Link>

              <Link className="navlink" href="/satellites">
                Satellites
              </Link>

              <Link className="navlink" href="/dashboard">
                Dashboard
              </Link>

              <Link className="navlink" href="/about">
                About
              </Link>
            </nav>

            <div className="flex gap-2">
              <Link
                href="/login"
                className="navlink rounded-lg border border-[#29405d] px-3 py-2"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="btn !py-2"
              >
                Join
              </Link>
            </div>
          </div>
        </header>

        {children}

        <footer className="mt-20 border-t border-[#1c2d49] py-8">
          <div className="shell flex flex-wrap justify-between gap-3 text-sm muted">
            <span>SpaceTrack Mission Control</span>
            <span>Simulation platform Educational project</span>
          </div>
        </footer>
      </body>
    </html>
  );
}