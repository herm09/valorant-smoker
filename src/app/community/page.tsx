import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "../../lib/db";
import { maps } from "../../data/maps";
import SmokeLayoutCard from "../../components/smoke-layout-card";
import { parseStoredSmokes } from "../../lib/smoke-json";
import { getAuthorHandle } from "../../lib/author-handle";
import { pageMetadata } from "../../lib/seo/page-metadata";

export const metadata: Metadata = pageMetadata({
    title:       "Community Valorant smoke layouts",
    description: "Browse free Valorant smoke layouts shared by other players on Ascent, Bind, Haven, Lotus and every other map, then share your own setups.",
    path:        "/community",
});

export default async function CommunityPage() {
    const layouts = await prisma.smokeLayout.findMany({
        where:   { isPublic: true },
        include: { user: { select: { username: true } } },
        orderBy: { createdAt: "desc" },
    });

    return (
        <main className="min-h-screen p-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-white light:text-gray-900">Community Smoke Layouts</h1>
                <p className="mt-2 max-w-2xl text-sm text-gray-400 light:text-gray-600">
                    Smoke setups shared by Valorant players for attack and defense, map by map.
                    Open a layout to see where each smoke goes, then build your own in the Smoke Editor
                    of any map and mark it as public to share it here.
                </p>
            </div>

            {layouts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                    <p className="text-gray-400 light:text-gray-500">No public layouts yet.</p>
                    <p className="mt-2 text-sm text-gray-600 light:text-gray-400">
                        Save a smoke layout and check &quot;Make public&quot; to share it here.
                    </p>
                    <Link href="/" className="mt-4 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-500">
                        Browse Maps
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {layouts.map((layout) => {
                        const map = maps.find((m) => m.id === layout.mapId);
                        const smokeCount = parseStoredSmokes(layout.smokes).length;
                        return (
                            <SmokeLayoutCard
                                key={layout.id}
                                id={layout.id}
                                name={layout.name}
                                mapName={map?.name ?? layout.mapId}
                                mapImage={map?.image ?? ""}
                                smokeCount={smokeCount}
                                authorHandle={getAuthorHandle(layout.user.username)}
                                createdAt={layout.createdAt}
                            />
                        );
                    })}
                </div>
            )}
        </main>
    );
}
