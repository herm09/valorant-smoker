import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "../config/site";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name:             SITE_NAME,
        short_name:       "Team Builder",
        description:      SITE_DESCRIPTION,
        start_url:        "/",
        display:          "standalone",
        background_color: "#030712",
        theme_color:      "#030712",
        icons: [
            { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
    };
}
