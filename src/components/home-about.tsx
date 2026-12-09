import Link from "next/link";
import { maps } from "../data/maps";
import { agents } from "../data/agents";
import { MAX_DUELISTS, MIN_CONTROLLERS } from "../config/game-rules";

const FEATURES = [
    {
        title: "Generate a balanced team",
        text:  `Pick a map and get a 5-agent composition with at least ${MIN_CONTROLLERS} Controller and no more than ${MAX_DUELISTS} Duelists, or build your own agent by agent.`,
    },
    {
        title: "Visualize smoke lineups",
        text:  "See where Controllers should smoke on attack and defense, placed directly on the map.",
    },
    {
        title: "Save and share your strats",
        text:  "Save your favorite compositions and smoke layouts, then share them with your team or the community.",
    },
];

const FAQ = [
    {
        q: "What is Valorant Team Builder?",
        a: "A free web tool to build Valorant team compositions and plan smoke lineups for every map in the competitive pool.",
    },
    {
        q: "Is it free?",
        a: "Yes. You can browse maps and compositions without an account. A free account lets you save compositions and smoke layouts.",
    },
    {
        q: "Is this an official Riot Games site?",
        a: "No. It is a fan project, not affiliated with or endorsed by Riot Games.",
    },
];

export default function HomeAbout() {
    return (
        <section className="mx-auto w-full max-w-7xl border-t border-gray-800 px-6 py-12 text-sm leading-relaxed text-gray-400 light:border-gray-200 light:text-gray-600">
            <h2 className="mb-6 text-2xl font-bold text-white light:text-gray-900">
                Build better Valorant team compositions
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
                {FEATURES.map((f) => (
                    <div key={f.title}>
                        <h3 className="mb-1 font-semibold text-white light:text-gray-900">{f.title}</h3>
                        <p>{f.text}</p>
                    </div>
                ))}
            </div>

            <p className="mt-8">
                Covers {maps.length} maps and {agents.length} agents:{" "}
                {maps.map((map, i) => (
                    <span key={map.id}>
                        <Link href={`/maps/${map.id}`} className="text-cyan-400 hover:underline">
                            {map.name} compositions
                        </Link>
                        {i < maps.length - 1 ? ", " : "."}
                    </span>
                ))}
            </p>

            <h2 className="mb-4 mt-12 text-xl font-bold text-white light:text-gray-900">FAQ</h2>
            <dl className="space-y-4">
                {FAQ.map((item) => (
                    <div key={item.q}>
                        <dt className="font-semibold text-white light:text-gray-900">{item.q}</dt>
                        <dd>{item.a}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
