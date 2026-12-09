import Link from "next/link";

const UPCOMING = [
    { title: "Flashes",              text: "Lineups and timings for blinds, to entry sites safely." },
    { title: "Molotovs & damage",    text: "Post-plant and anti-rush lineups for damage utility." },
    { title: "Recon & info",         text: "Where to send recon to clear angles and find enemies." },
    { title: "Sentinel setups",      text: "Trap and turret placements to hold a site alone." },
    { title: "Walls",                text: "Wall placements to cut sightlines on entry and retake." },
];

export default function HomeRoadmap() {
    return (
        <section className="border-t border-gray-800 bg-gray-900/40 light:border-gray-200 light:bg-gray-50">
            <div className="mx-auto w-full max-w-7xl px-6 py-14">
                <span className="rounded-full bg-brand-900/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-300 light:bg-brand-300/30 light:text-brand-600">
                    Coming soon
                </span>
                <h2 className="mt-4 text-3xl font-bold text-white light:text-gray-900">More than smokes</h2>
                <p className="mt-2 max-w-2xl text-sm text-gray-400 light:text-gray-600">
                    Smokes are just the start. The goal is to plan all of your team&apos;s utility on the same map.
                </p>

                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {UPCOMING.map((item) => (
                        <li key={item.title} className="rounded-xl border border-dashed border-gray-700 p-5 light:border-gray-300">
                            <h3 className="font-semibold text-white light:text-gray-900">{item.title}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-gray-400 light:text-gray-600">{item.text}</p>
                        </li>
                    ))}
                </ul>

                <p className="mt-8 text-sm text-gray-500">
                    Questions? Check the <Link href="/faq" className="text-brand-400 hover:underline">FAQ</Link>.
                </p>
            </div>
        </section>
    );
}
