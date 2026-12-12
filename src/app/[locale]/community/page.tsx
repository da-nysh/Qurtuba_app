import { PublicPage } from "@/components/public-page";

type PageProps = { params: Promise<{ locale: string }> };

export default async function CommunityPage({ params }: PageProps) {
  const { locale } = await params;
  return (
    <PublicPage locale={locale} eyebrow="Community" title="Education and service for the wider community" description="Discover ongoing services, institutional projects, community activities, events, and ways to contribute." links={[
      { href: "community/services", title: "Social Services", description: "Educational guidance and community support initiatives." },
      { href: "community/projects", title: "Our Projects", description: "Explore institutional projects, objectives, and outcomes." },
      { href: "community/activities", title: "Community Activities", description: "Regular activities and outreach opportunities." },
      { href: "community/events", title: "Events", description: "Seminars, gatherings, programs, and announcements." },
      { href: "community/involved", title: "Get Involved", description: "Learn how to participate or support the institute." },
    ]} />
  );
}
