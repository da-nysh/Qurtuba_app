export default function ArticlesPage() {
  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Articles & Research</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Knowledge in depth</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Read Quranic studies, Hadith studies, Islamic history, jurisprudence, contemporary issues, education, and research.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {["Quranic Studies", "Hadith Studies", "Islamic History", "Jurisprudence", "Contemporary Issues", "Education", "Research"].map((category) => (
            <button key={category} type="button" className="rounded-full border border-[#d6d1c2] bg-white px-4 py-2 text-sm text-[#536158]">
              {category}
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-lg border border-dashed border-[#c9c2b1] bg-[#fbfaf7] p-8">
          <h2 className="text-xl font-semibold">No published articles yet</h2>
          <p className="mt-3 text-[#69756f]">Approved articles and research papers will appear here.</p>
        </div>
      </section>
    </main>
  );
}
