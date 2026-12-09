import Link from "next/link";

export default function SiteFooter() {
    return (
        <footer className="mt-auto border-t border-gray-800 px-6 py-6 text-center text-xs text-gray-500 light:border-gray-200">
            <p>
                Valorant Team Builder is a fan project, not affiliated with Riot Games.
                {" · "}
                <Link href="/privacy" className="underline transition-colors hover:text-gray-300 light:hover:text-gray-700">
                    Politique de confidentialité
                </Link>
            </p>
        </footer>
    );
}
