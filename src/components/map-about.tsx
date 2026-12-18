import Link from "next/link";
import type { Agent, ValorantMap } from "../types/valorant";
import { maps } from "../data/maps";
import { getFeaturedAgents, getSmokeLabels } from "../lib/seo/map-seo";

type Props = { map: ValorantMap; agents: Agent[] };

const h2Class = "mb-3 text-xl font-bold text-white light:text-gray-900";

export default function MapAbout({ map, agents }: Props) {
    const featured    = getFeaturedAgents(map, agents);
    const smokeLabels = getSmokeLabels(map);
    const otherMaps   = maps.filter((m) => m.id !== map.id);

    return (
        <section className="mx-auto w-full max-w-4xl px-6 py-10 text-sm leading-relaxed text-gray-400 light:text-gray-600">
            <h2 className={h2Class}>About {map.name}</h2>
            <p>{map.overview}</p>

            <h2 className={`mt-8 ${h2Class}`}>Best team composition for {map.name}</h2>
            {featured.length > 0 && (
                <p>
                    Recommended agents on {map.name}:{" "}
                    {featured.map((a) => `${a.name} (${a.role})`).join(", ")}.
                    Use the generator above to get a balanced composition, or build your own.
                </p>
            )}
            {smokeLabels.length > 0 && (
                <p className="mt-3">
                    Key smoke spots on {map.name}: {smokeLabels.join(", ")}.
                    Open the Smoke Editor tab to place them for attack or defense.
                </p>
            )}

            <h2 className={`mt-8 ${h2Class}`}>Other maps</h2>
            <ul className="flex flex-wrap gap-2">
                {otherMaps.map((m) => (
                    <li key={m.id}>
                        <Link
                            href={`/maps/${m.id}`}
                            className="inline-block rounded-md border border-gray-800 px-3 py-1 text-gray-300 transition-colors hover:border-brand-500 hover:text-white light:border-gray-200 light:text-gray-700 light:hover:text-gray-900"
                        >
                            {m.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
