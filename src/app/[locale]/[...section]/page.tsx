type PageProps = {
  params: Promise<{ locale: string; section: string[] }>;
};

const labels: Record<string, Record<string, string>> = {
  en: {
    lectures: "Lectures",
    courses: "Courses",
    library: "Digital Library",
    articles: "Articles & Research",
    questions: "Questions & Answers",
    quotes: "Quotes & Wisdom",
    school: "School",
    madrassa: "Madrassa",
    programs: "Academic Programs",
    admissions: "Admissions",
    faculty: "Teachers & Faculty",
    calendar: "Academic Calendar",
    services: "Social Services",
    projects: "Our Projects",
    activities: "Community Activities",
    events: "Events",
    involved: "Get Involved",
    mission: "Mission & Vision",
    scholars: "Our Scholars",
    team: "Our Team",
  },
};

export default async function SectionPage({ params }: PageProps) {
  const { locale, section } = await params;
  const slug = section.at(-1) ?? "page";
  const title =
    labels[locale]?.[slug] ??
    labels.en[slug] ??
    slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <main className="editorial-grid min-h-[560px]">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <p className="eyebrow">{section[0] ?? "Qurtuba"}</p>
        <h1 className="mt-4 text-4xl font-semibold md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#536158]">
          Content for this section will be managed through the platform CMS and published after review.
        </p>
      </div>
    </main>
  );
}
