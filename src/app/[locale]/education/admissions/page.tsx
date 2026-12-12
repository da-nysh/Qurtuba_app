export default function AdmissionsPage() {
  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Admissions</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Admission Information</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Published admissions details are reviewed before release and may differ by campus or program.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-10 md:grid-cols-3 lg:px-8">
        {[
          ["1. Requirements", "Age, academic prerequisites, documents, and interview requirements."],
          ["2. Application", "Program selection, submitted details, and required attachments."],
          ["3. Review", "Institutional review, notification, and registration steps."],
        ].map(([title, description]) => (
          <article key={title} className="rounded-lg border border-[#ddd8cb] bg-white p-6">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-3 leading-7 text-[#69756f]">{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
