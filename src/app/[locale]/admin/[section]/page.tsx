import { requireManagement } from "@/lib/auth/guard";

type PageProps = {
  params: Promise<{ locale: string; section: string }>;
};

const titles: Record<string, { title: string; description: string; items: string[] }> = {
  organization: {
    title: "Organization",
    description: "Taxonomy, speakers, authors, media, and translations.",
    items: ["Categories", "Tags", "Speakers & Authors", "Media Library", "Translations"],
  },
  education: {
    title: "Education & Community",
    description: "Institutional education, locations, services, and events.",
    items: ["School", "Madrassa", "Academic Programs", "Social Services", "Projects", "Events", "Locations"],
  },
  people: {
    title: "People",
    description: "Users, students, instructors, scholars, staff, and role assignments.",
    items: ["Users", "Students", "Instructors", "Scholars", "Staff", "Roles & Permissions"],
  },
  configuration: {
    title: "Configuration",
    description: "Pages, navigation, languages, policies, audit logs, and site settings.",
    items: ["Pages", "Navigation", "Languages", "Site Settings", "Access Policies", "Audit Logs"],
  },
  questions: {
    title: "Questions & Answers",
    description: "Moderate submitted questions and published scholar responses.",
    items: ["Pending", "Under Review", "Assigned", "Answered", "Published"],
  },
  dashboard: {
    title: "Dashboard",
    description: "Overview and activity for the institution.",
    items: ["Overview", "Activity", "Analytics"],
  },
};

export default async function AdminSectionPage({ params }: PageProps) {
  const { locale, section } = await params;
  await requireManagement(locale);
  const view = titles[section] ?? {
    title: section.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
    description: "Administration section.",
    items: [],
  };

  return (
    <main className="min-h-[680px] bg-[#f7f5ef]">
      <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <p className="eyebrow">Administration</p>
        <h1 className="mt-3 text-4xl font-semibold">{view.title}</h1>
        <p className="mt-4 text-[#69756f]">{view.description}</p>
        {view.items.length > 0 && (
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {view.items.map((item) => (
              <article key={item} className="rounded-lg border border-[#ddd8cb] bg-white p-6">
                <h2 className="font-semibold">{item}</h2>
                <p className="mt-2 text-sm leading-6 text-[#69756f]">Managed through the Supabase-backed administration interface.</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
