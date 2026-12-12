"use client";

export default function ErrorPage({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <main className="grid min-h-[60vh] place-items-center px-6 text-center">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#806f47]">Error</p>
        <h1 className="mt-3 text-3xl font-semibold">The page could not be loaded</h1>
        <button type="button" onClick={reset} className="mt-6 rounded-md bg-[#1f4d3a] px-5 py-3 font-semibold text-white">
          Try again
        </button>
      </div>
    </main>
  );
}
