import Link from "next/link";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function CourseDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <main>
      <section className="editorial-grid border-b border-[#ddd8cb]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="eyebrow">Course</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#536158]">
            Course overview, instructor, difficulty, modules, lessons, readings, and enrollment options.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-[1fr_280px] lg:px-8">
        <div className="rounded-lg border border-[#ddd8cb] bg-white p-6">
          <h2 className="text-xl font-semibold">Course Content</h2>
          <p className="mt-3 text-[#69756f]">Published modules and lessons will appear here.</p>
        </div>
        <aside className="rounded-lg border border-[#ddd8cb] bg-[#edf0e8] p-6">
          <h2 className="font-semibold">Enrollment</h2>
          <p className="mt-3 text-sm leading-6 text-[#69756f]">
            Public courses open immediately. Registration courses require approval or account access.
          </p>
          <Link href={`/${locale}/account/sign-in`} className="mt-5 block rounded-md bg-[#1f4d3a] px-4 py-3 text-center font-semibold text-white">
            Sign in
          </Link>
        </aside>
      </section>
    </main>
  );
}
