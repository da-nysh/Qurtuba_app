type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function LibraryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-5xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Library Resource</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">{title}</h1>
          <div className="mt-8 grid gap-4 rounded-lg border border-[#ddd8cb] bg-white p-6 md:grid-cols-2">
            <p className="text-sm text-[#69756f]">Author and publication details</p>
            <p className="text-sm text-[#69756f]">Language and edition</p>
          </div>
          <p className="mt-6 max-w-2xl leading-8 text-[#536158]">
            PDF viewing and downloads are enabled only according to the publication access level and download permissions.
          </p>
        </div>
      </section>
    </main>
  );
}
