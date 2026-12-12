import Link from "next/link";
import { requireManagement } from "@/lib/auth/guard";

type PageProps = { params: Promise<{ locale: string }> };

export default async function AdminPage({ params }: PageProps) {
  const { locale } = await params;
  await requireManagement(locale);
  const sections = [
    ["Dashboard", "Overview and activity"],
    ["Content", "Lectures, playlists, courses, library, articles, and questions"],
    ["Organization", "Categories, tags, speakers, authors, media, and translations"],
    ["Education", "School, madrassa, programs, events, and locations"],
    ["People", "Users, students, instructors, scholars, staff, and roles"],
    ["Configuration", "Pages, navigation, languages, policies, and audit logs"],
  ];

  return (
    <main className="grid min-h-[680px] md:grid-cols-[220px_1fr]">
      <aside className="border-e border-[#ddd8cb] bg-[#edf0e8] p-5">
        <Link href={`/${locale}/admin`} className="font-bold text-[#1f4d3a]">
          Admin
        </Link>
        <nav className="mt-8 grid gap-2 text-sm">
          {sections.map(([title]) => (
            <Link
              key={title}
              href={`/${locale}/admin/${title === "Content" ? "content" : title.toLowerCase()}`}
              className="rounded-md px-3 py-2 text-start hover:bg-white"
            >
              {title}
            </Link>
          ))}
        </nav>
      </aside>
      <section className="p-6 lg:p-10">
        <p className="eyebrow">Administration</p>
        <h1 className="mt-3 text-4xl font-semibold">Platform overview</h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sections.map(([title, description]) => (
            <article key={title} className="rounded-lg border border-[#ddd8cb] bg-white p-6">
              <h2 className="font-semibold text-[#26352d]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#69756f]">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
