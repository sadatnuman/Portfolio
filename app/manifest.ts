import type { MetadataRoute } from "next";
import { profile } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name}, ${profile.role}`,
    short_name: profile.shortName,
    description: `Portfolio of ${profile.name}, ${profile.role} at ${profile.company}.`,
    start_url: "/",
    display: "browser",
    background_color: "#0f1424",
    theme_color: "#3b82f6",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
