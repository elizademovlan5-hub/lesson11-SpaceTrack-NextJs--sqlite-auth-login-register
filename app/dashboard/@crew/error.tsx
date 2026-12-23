"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="panel p-5">
      <p className="text-sm text-rose-300">
        This dashboard panel failed to load.
      </p>

      <button className="btn mt-4" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}