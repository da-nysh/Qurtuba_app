import Link from "next/link";

type PageProps = { params: Promise<{ locale: string }> };

export default async function ProjectsPage({ params }: PageProps) {
  const { locale } = await params;
  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Our Projects</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Institutional Initiatives</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Explore project objectives, locations, dates, progress updates, outcomes, and activities.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="rounded-lg border border-dashed border-[#c9c2b1] bg-[#fbfaf7] p-8">
          <h2 className="text-xl font-semibold">No published projects yet</h2>
          <p className="mt-3 text-[#69756f]">Approved institutional projects will be listed here.</p>
          <Link href={`/${locale}/community`} className="mt-5 inline-block text-sm font-semibold text-[#1f4d3a]">
            Back to Community
          </Link>
        </div>
      </section>
    </main>
  );
}
