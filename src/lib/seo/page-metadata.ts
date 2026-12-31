import type { Metadata } from "next";

type PageMetadataInput = {
    title:       string;
    description: string;
    /** Chemin de la page, ex. "/faq" (sert d'URL canonique). */
    path:        string;
};

// Métadonnées d'une page publique : titre, description, URL canonique,
// et les mêmes infos pour les aperçus de partage (Open Graph, X/Twitter),
// pour que chaque page ait un aperçu à elle et pas celui de l'accueil.
// L'image est remise explicitement : un `openGraph` défini dans une page
// fait sinon perdre l'image héritée de src/app/opengraph-image.png.
const SHARE_IMAGE = {
    width:  1200,
    height: 630,
    alt:    "Valorant Smoker – team compositions and smoke lineups for every map",
};

export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph:  { title, description, url: path, images: [{ url: "/opengraph-image.png", ...SHARE_IMAGE }] },
        twitter:    { title, description, images: [{ url: "/twitter-image.png", ...SHARE_IMAGE }] },
    };
}
