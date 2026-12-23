import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell py-24 text-center">
      <h1 className="text-4xl font-black">
        Page not found
      </h1>

      <Link href="/" className="btn mt-6">
        Go home
      </Link>
    </main>
  );
}