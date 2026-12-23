import Skeleton from "@/components/Skeleton";

export default function Loading() {
  return (
    <main className="shell py-12">
      <Skeleton count={6} />
    </main>
  );
}