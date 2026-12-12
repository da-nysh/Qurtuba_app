import { PublicPage } from "@/components/public-page";

type PageProps = { params: Promise<{ locale: string }> };

export default async function MadrassaPage({ params }: PageProps) {
  const { locale } = await params;
  return (
    <PublicPage
      locale={locale}
      eyebrow="Madrassa"
      title="Islamic learning and classical curriculum"
      description="Explore the madrassa curriculum, programs, admission requirements, scholars, academic calendar, announcements, and location."
      links={[
        { href: "education/programs", title: "Courses & Curriculum", description: "Structured Islamic educational pathways." },
        { href: "education/admissions", title: "Admissions", description: "Entry requirements and application information." },
        { href: "education/faculty", title: "Teachers & Scholars", description: "Learn about qualified teaching staff." },
        { href: "education/calendar", title: "Academic Calendar", description: "Classes, terms, examinations, and seminars." },
        { href: "locations", title: "Location & Contact", description: "Campus and contact information." },
      ]}
    />
  );
}
