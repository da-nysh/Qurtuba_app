import { PublicPage } from "@/components/public-page";

type PageProps = { params: Promise<{ locale: string }> };

export default async function SchoolPage({ params }: PageProps) {
  const { locale } = await params;
  return (
    <PublicPage
      locale={locale}
      eyebrow="Education"
      title="Qurtuba School"
      description="Discover the school introduction, educational programs, admissions, faculty, facilities, calendar, announcements, location, and gallery."
      links={[
        { href: "education/admissions", title: "Admissions", description: "Requirements, application dates, and entry process." },
        { href: "education/faculty", title: "Faculty", description: "Meet teachers and academic staff." },
        { href: "education/programs", title: "Programs", description: "Explore academic stages and learning programs." },
        { href: "education/calendar", title: "Academic Calendar", description: "Terms, examinations, holidays, and events." },
        { href: "locations", title: "Location & Contact", description: "Find campus details and contact information." },
      ]}
    />
  );
}
