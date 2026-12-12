import { PublicPage } from "@/components/public-page";

type PageProps = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  return (
    <PublicPage
      locale={locale}
      eyebrow="About Us"
      title="A trusted centre for knowledge and community"
      description="Learn about Qurtuba Institute, its mission, scholars, team, locations, and institutional values."
      links={[
        { href: "about/mission", title: "Mission & Vision", description: "Our purpose and direction." },
        { href: "about/scholars", title: "Our Scholars", description: "Meet scholars connected with the institute." },
        { href: "about/team", title: "Our Team", description: "View institutional faculty and staff." },
        { href: "locations", title: "Locations", description: "Find campuses and contact points." },
        { href: "contact", title: "Contact", description: "Ask a question or contact the institute." },
      ]}
    />
  );
}
