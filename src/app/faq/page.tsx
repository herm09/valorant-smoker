import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../../components/json-ld";
import { FAQ } from "../../config/faq";
import { pageMetadata } from "../../lib/seo/page-metadata";

export const metadata: Metadata = pageMetadata({
    title:       "FAQ: Valorant team builder & smoke planner",
    description: "Answers about Valorant Smoker: how the free team comp generator works, how to place and share smoke lineups, accounts and upcoming features.",
    path:        "/faq",
});

const STRUCTURED_DATA = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
};

export default function FaqPage() {
    return (
        <main className="mx-auto w-full max-w-3xl px-6 py-12">
            <h1 className="text-4xl font-bold text-white light:text-gray-900">FAQ</h1>
            <p className="mt-2 text-sm text-gray-400 light:text-gray-600">
                Everything you need to know about Valorant Smoker.
            </p>

            <div className="mt-8 divide-y divide-gray-800 rounded-xl border border-gray-800 light:divide-gray-200 light:border-gray-200">
                {FAQ.map((item) => (
                    <details key={item.q} className="group px-5 py-4">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white light:text-gray-900">
                            {item.q}
                            <span className="text-brand-400 transition-transform group-open:rotate-45">+</span>
                        </summary>
                        <p className="mt-2 text-sm leading-relaxed text-gray-400 light:text-gray-600">{item.a}</p>
                    </details>
                ))}
            </div>

            <p className="mt-8 text-sm text-gray-500">
                Still have a question?{" "}
                <a href="https://github.com/herm09/valorant-smoker/issues" className="text-brand-400 hover:underline">
                    Ask on GitHub
                </a>{" "}
                or go back to the <Link href="/" className="text-brand-400 hover:underline">home page</Link>.
            </p>

            <JsonLd data={STRUCTURED_DATA} />
        </main>
    );
}
