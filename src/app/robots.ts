import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const origin = process.env.APP_URL || "http://localhost:3000";
  return {
    rules: {
      userAgent: "*",
      ...(origin.startsWith("https://amafhemployment.ae")
        ? {
            allow: "/",
            disallow: [
              "/dashboard",
              "/employer",
              "/team",
              "/api/",
              "/sign-in",
              "/register",
              "/reset-password",
              "/forgot-password",
              "/*?*",
            ],
          }
        : { disallow: "/" }),
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}
