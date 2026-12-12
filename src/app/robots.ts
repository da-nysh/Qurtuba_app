import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/en/dashboard/", "/en/admin/", "/ur/dashboard/", "/ur/admin/", "/ar/dashboard/", "/ar/admin/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
