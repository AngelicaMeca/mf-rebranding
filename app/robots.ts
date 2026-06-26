import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://getmetricflow.com/sitemap.xml",
    host: "https://getmetricflow.com",
  };
}
