// Informations globales du site (SEO, bandeau de développement).

function resolveSiteUrl(): string {
    if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
    // Variable fournie automatiquement par Vercel : domaine de production du projet.
    if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
        return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
    }
    return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "Valorant Team Builder";

export const SITE_DESCRIPTION =
    "Build Valorant team compositions for every map, visualize smoke lineups and share your strategies with the community.";

export const SITE_KEYWORDS = [
    "Valorant",
    "team builder",
    "Valorant composition",
    "Valorant smokes",
    "smoke lineups",
    "Valorant maps",
    "Valorant agents",
];

// Texte du bandeau affiché en haut de toutes les pages tant que le site n'est pas fini.
export const DEV_BANNER_TEXT =
    "🚧 This site is still in development: some features may be missing or change. Thanks for your patience!";

// Pages privées (connexion, compte, données perso) à ne pas faire indexer par Google.
export const PRIVATE_PATHS = [
    "/api/",
    "/login",
    "/register",
    "/profile",
    "/compositions",
    "/smoke-layouts",
];
