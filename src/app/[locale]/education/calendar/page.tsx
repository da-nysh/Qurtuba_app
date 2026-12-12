export default function CalendarPage() {
  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Academic Calendar</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Dates & Academic Events</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Term dates, examinations, admissions, seminars, holidays, and institutional announcements.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="rounded-lg border border-dashed border-[#c9c2b1] bg-[#fbfaf7] p-8">
          <h2 className="text-xl font-semibold">Calendar will be published by the institution</h2>
          <p className="mt-3 text-[#69756f]">Campus-specific dates will remain separate from general public events.</p>
        </div>
      </section>
    </main>
  );
}
