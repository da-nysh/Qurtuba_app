import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const locales = ["en", "ur", "ar"] as const;
  const sections = [
    "",
    "/learn",
    "/learn/lectures",
    "/learn/courses",
    "/learn/library",
    "/learn/articles",
    "/learn/questions",
    "/learn/quotes",
    "/education",
    "/education/school",
    "/education/madrassa",
    "/education/admissions",
    "/education/calendar",
    "/community",
    "/community/services",
    "/community/projects",
    "/community/events",
    "/community/activities",
    "/community/involved",
    "/about",
    "/locations",
    "/contact",
  ];

  return locales.flatMap((locale) =>
    sections.map((section) => ({
      url: `${baseUrl}/${locale}${section}`,
      changeFrequency: "weekly" as const,
      priority: section === "" ? 1 : 0.8,
    })),
  );
}
