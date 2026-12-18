import type { MetadataRoute } from "next";
import { maps } from "../data/maps";
import { SITE_URL } from "../config/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages: MetadataRoute.Sitemap = [
        { url: SITE_URL,                 changeFrequency: "weekly", priority: 1   },
        { url: `${SITE_URL}/community`,  changeFrequency: "daily",  priority: 0.8 },
        { url: `${SITE_URL}/faq`,        changeFrequency: "monthly", priority: 0.6 },
        { url: `${SITE_URL}/privacy`,    changeFrequency: "yearly",  priority: 0.2 },
    ];

    const mapPages: MetadataRoute.Sitemap = maps.map((map) => ({
        url:             `${SITE_URL}/maps/${map.id}`,
        changeFrequency: "monthly",
        priority:        0.7,
    }));

    return [...staticPages, ...mapPages];
}
