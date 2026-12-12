export default function QuotesPage() {
  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Quotes & Wisdom</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Attributed Wisdom</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Quotations and scholarly reflections with Arabic text, translations, attribution, and references.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="rounded-lg border border-dashed border-[#c9c2b1] bg-[#fbfaf7] p-8">
          <h2 className="text-xl font-semibold">No published quotes yet</h2>
          <p className="mt-3 text-[#69756f]">Every published quotation will include source and attribution information.</p>
        </div>
      </section>
    </main>
  );
}
