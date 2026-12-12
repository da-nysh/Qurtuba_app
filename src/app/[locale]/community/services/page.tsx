export default function ServicesPage() {
  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Social Services</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Community Support</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Ongoing educational guidance and community support offered directly by the institute.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="rounded-lg border border-dashed border-[#c9c2b1] bg-[#fbfaf7] p-8">
          <h2 className="text-xl font-semibold">No active services published</h2>
          <p className="mt-3 text-[#69756f]">Only services confirmed and offered by the institution will be displayed.</p>
        </div>
      </section>
    </main>
  );
}
