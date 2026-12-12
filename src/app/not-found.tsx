import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center px-6 text-center">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#806f47]">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
        <Link href="/en" className="mt-6 inline-block rounded-md bg-[#1f4d3a] px-5 py-3 font-semibold text-white">
          Return home
        </Link>
      </div>
    </main>
  );
}
