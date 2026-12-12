import Link from "next/link";

type PageProps = { params: Promise<{ locale: string }> };

export default async function LecturesPage({ params }: PageProps) {
  const { locale } = await params;

  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Lectures</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Latest Lectures</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Browse approved audio and video lectures by speaker, language, and subject.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="grid gap-4 md:grid-cols-[220px_1fr]">
          <aside className="rounded-lg border border-[#ddd8cb] bg-white p-5">
            <h2 className="font-semibold">Filters</h2>
            <div className="mt-4 grid gap-3 text-sm text-[#69756f]">
              <span>All formats</span>
              <span>All languages</span>
              <span>All speakers</span>
              <span>All subjects</span>
            </div>
          </aside>
          <div className="rounded-lg border border-dashed border-[#c9c2b1] bg-[#fbfaf7] p-8">
            <h2 className="text-xl font-semibold">No published lectures yet</h2>
            <p className="mt-3 max-w-xl leading-7 text-[#69756f]">
              Approved and published lecture content will appear here automatically.
            </p>
            <Link href={`/${locale}/learn`} className="mt-5 inline-block text-sm font-semibold text-[#1f4d3a]">
              Back to Learn
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
