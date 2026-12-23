export default async function Statistics() {
  await new Promise((r) => setTimeout(r, 900));

  return (
    <div className="panel p-5">
      <h2 className="mb-4 font-bold">
        Statistics
      </h2>

      <p className="text-3xl font-black text-cyan-200">
        12
      </p>

      <p className="text-xs muted">
        Registered missions
      </p>

      <p className="mt-4 text-3xl font-black text-cyan-200">
        06
      </p>

      <p className="text-xs muted">
        Satellite assets
      </p>
    </div>
  );
}