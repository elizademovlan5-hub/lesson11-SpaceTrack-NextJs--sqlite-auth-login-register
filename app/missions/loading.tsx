import Skeleton from "@/components/Skeleton";

export default function Loading() {
  return (
    <main className="shell py-12">
      <div className="mb-8 h-12 w-72 animate-pulse rounded bg-slate-800" />

      <Skeleton count={6} />
    </main>
  );
}