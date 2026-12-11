import type { NextConfig } from "next";

// En-têtes de sécurité envoyés avec chaque page.
const securityHeaders = [
    // Empêche d'afficher le site dans une iframe d'un autre site (clickjacking).
    { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
    { key: "X-Frame-Options", value: "DENY" },
    // Le navigateur ne devine pas le type d'un fichier à la place du serveur.
    { key: "X-Content-Type-Options", value: "nosniff" },
    // N'envoie que le domaine (pas l'URL complète) aux autres sites.
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    // Le site n'utilise ni caméra, ni micro, ni géolocalisation.
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
    // Force le HTTPS pendant 2 ans.
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
    poweredByHeader: false,
    async headers() {
        return [{ source: "/:path*", headers: securityHeaders }];
    },
};

export default nextConfig;
