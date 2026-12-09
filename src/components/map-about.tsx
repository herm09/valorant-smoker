import type { Agent, ValorantMap } from "../types/valorant";

type Props = { map: ValorantMap; agents: Agent[] };

export default function MapAbout({ map, agents }: Props) {
    const featured = map.featuredAgents
        .map((id) => agents.find((a) => a.id === id))
        .filter((a): a is Agent => a !== undefined);
    const smokeLabels = [...new Set(map.smokes.map((s) => s.label))];

    return (
        <section className="mx-auto w-full max-w-4xl px-6 py-10 text-sm leading-relaxed text-gray-400 light:text-gray-600">
            <h2 className="mb-3 text-xl font-bold text-white light:text-gray-900">
                Best team composition for {map.name}
            </h2>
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
                </p>
            )}
        </section>
    );
}
