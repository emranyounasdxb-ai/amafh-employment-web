import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AMAFH Employment",
    short_name: "AMAFH",
    description: "Your next role starts here.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f7f5",
    theme_color: "#a20b70",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/mark-web.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
