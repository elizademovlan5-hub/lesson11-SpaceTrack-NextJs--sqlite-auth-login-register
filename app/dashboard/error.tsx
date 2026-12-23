"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="panel p-8">
      <p>Dashboard could not load.</p>

      <button className="btn mt-4" onClick={() => reset()}>
        Retry
      </button>
    </div>
  );
}