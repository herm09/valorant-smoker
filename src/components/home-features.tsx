import { TEAM_SIZE } from "../config/game-rules";

const FEATURES = [
    {
        icon: "⚔",
        title: "Build your team",
        text:  "Generate a balanced composition for any map in one click, or pick your agents one by one with role filters.",
    },
    {
        icon: "💨",
        title: "Plan your smokes",
        text:  "Place smokes on the minimap for attack and defense, and see the key spots each Controller should cover.",
    },
    {
        icon: "💾",
        title: "Save your strats",
        text:  "Keep your favorite compositions and smoke layouts in your account, ready for your next match.",
    },
    {
        icon: "🌍",
        title: "Share with the community",
        text:  "Make a layout public and find the setups other players share on the Community page.",
    },
];

const STEPS = [
    "Pick a map",
    `Generate or build your ${TEAM_SIZE}-agent team`,
    "Place your smokes on the map",
    "Save it and share it with your team",
];

export default function HomeFeatures() {
    return (
        <section className="mx-auto w-full max-w-7xl px-6 py-14">
            <h2 className="text-3xl font-bold text-white light:text-gray-900">What you can do</h2>
            <p className="mt-2 max-w-2xl text-sm text-gray-400 light:text-gray-600">
                Valorant Smoker helps you and your team prepare before the match: who plays what, and where the utility goes.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {FEATURES.map((f) => (
                    <div key={f.title} className="rounded-xl border border-gray-800 bg-gray-900/50 p-5 light:border-gray-200 light:bg-white">
                        <span className="text-2xl" aria-hidden="true">{f.icon}</span>
                        <h3 className="mt-3 font-semibold text-white light:text-gray-900">{f.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-gray-400 light:text-gray-600">{f.text}</p>
                    </div>
                ))}
            </div>

            <h2 className="mt-14 text-xl font-bold text-white light:text-gray-900">How it works</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map((step, i) => (
                    <li key={step} className="flex items-center gap-3 text-sm text-gray-300 light:text-gray-700">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 font-bold text-white">
                            {i + 1}
                        </span>
                        {step}
                    </li>
                ))}
            </ol>
        </section>
    );
}
