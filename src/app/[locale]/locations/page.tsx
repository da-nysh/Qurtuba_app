import { PublicPage } from "@/components/public-page";

type PageProps = { params: Promise<{ locale: string }> };

export default async function LocationsPage({ params }: PageProps) {
  const { locale } = await params;
  return (
    <PublicPage locale={locale} eyebrow="Locations" title="Campuses and contact points" description="Find institute campuses, educational facilities, and publicly listed contact information." links={[
      { href: "contact", title: "Contact the Institute", description: "Send an enquiry through the institute contact information." },
    ]} />
  );
}
