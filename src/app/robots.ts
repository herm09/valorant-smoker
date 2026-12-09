import type { MetadataRoute } from "next";
import { PRIVATE_PATHS, SITE_URL } from "../config/site";

const AI_CRAWLERS = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
            // Robots des moteurs de recherche IA, autorisés explicitement
            // pour que les assistants puissent trouver et citer le site.
            { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE_PATHS },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
