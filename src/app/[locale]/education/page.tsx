import { PublicPage } from "@/components/public-page";

type PageProps = { params: Promise<{ locale: string }> };

export default async function EducationPage({ params }: PageProps) {
  const { locale } = await params;
  return (
    <PublicPage locale={locale} eyebrow="Education" title="Structured learning for school and madrassa students" description="Explore physical education programs, admissions, faculty, facilities, announcements, and academic calendars." links={[
      { href: "education/school", title: "School", description: "Programs, admissions, faculty, facilities, and announcements." },
      { href: "education/madrassa", title: "Madrassa", description: "Curriculum, courses, admissions, and scholarly teaching." },
      { href: "education/programs", title: "Academic Programs", description: "Explore structured institutional programs." },
      { href: "education/admissions", title: "Admissions", description: "Requirements, dates, and application information." },
      { href: "education/faculty", title: "Teachers & Faculty", description: "Learn about teachers and academic staff." },
      { href: "education/calendar", title: "Academic Calendar", description: "View terms, dates, seminars, and events." },
    ]} />
  );
}
