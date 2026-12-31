import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { maps } from "../../../data/maps";
import { agents } from "../../../data/agents";
import MapTabs from "../../../components/map-tabs";
import MapAbout from "../../../components/map-about";
import JsonLd from "../../../components/json-ld";
import { SITE_URL } from "../../../config/site";
import { pageMetadata } from "../../../lib/seo/page-metadata";
import { mapPageDescription, mapPageTitle } from "../../../lib/seo/map-seo";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const map = maps.find((m) => m.id === id);
    if (!map) return {};

    return pageMetadata({
        title:       mapPageTitle(map),
        description: mapPageDescription(map, agents),
        path:        `/maps/${map.id}`,
    });
}

export default async function MapPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const map = maps.find((m) => m.id === id);

    if (!map) notFound();

    return (
        <main className="flex min-h-screen flex-col">
            <div className="border-b border-gray-800 px-6 py-4 light:border-gray-200">
                <Link
                    href="/"
                    className="mb-1 inline-flex items-center gap-1 text-xs text-gray-600 transition-colors hover:text-gray-300 light:text-gray-400 light:hover:text-gray-700"
                >
                    ← Maps
                </Link>
                <h1 className="text-2xl font-bold text-white light:text-gray-900">
                    {map.name}{" "}
                    <span className="text-base font-normal text-gray-500">team comp &amp; smoke spots</span>
                </h1>
            </div>
            <MapTabs agents={agents} map={map} />
            <MapAbout map={map} agents={agents} />
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    itemListElement: [
                        { "@type": "ListItem", position: 1, name: "Maps", item: SITE_URL },
                        { "@type": "ListItem", position: 2, name: map.name, item: `${SITE_URL}/maps/${map.id}` },
                    ],
                }}
            />
        </main>
    );
}
