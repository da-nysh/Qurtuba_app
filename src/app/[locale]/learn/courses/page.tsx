export default function CoursesPage() {
  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Courses</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Structured Learning</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Follow organized courses with modules, lessons, readings, quizzes, and progress tracking.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="rounded-lg border border-dashed border-[#c9c2b1] bg-[#fbfaf7] p-8">
          <h2 className="text-xl font-semibold">No published courses yet</h2>
          <p className="mt-3 leading-7 text-[#69756f]">
            Public and enrolled courses will appear here after publishing.
          </p>
        </div>
      </section>
    </main>
  );
}
