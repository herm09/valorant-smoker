import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../../lib/seo/page-metadata";

export const metadata: Metadata = pageMetadata({
    title:       "Politique de confidentialité",
    description: "Quelles données Valorant Smoker collecte, pourquoi, et comment les supprimer.",
    path:        "/privacy",
});

const LAST_UPDATED = "9 décembre 2026";
const ISSUES_URL   = "https://github.com/herm09/valorant-smoker/issues";

// L'adresse de contact vient d'une variable d'environnement pour ne pas l'écrire dans le code.
const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? null;

const h2Class = "mt-8 mb-2 text-lg font-semibold text-white light:text-gray-900";
const ulClass = "list-disc space-y-1 pl-6";

function Contact() {
    if (CONTACT_EMAIL) {
        return <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-400 underline">{CONTACT_EMAIL}</a>;
    }
    return <a href={ISSUES_URL} className="text-brand-400 underline">la page GitHub du projet</a>;
}

export default function PrivacyPage() {
    return (
        <main className="mx-auto w-full max-w-3xl px-6 py-10 text-sm leading-relaxed text-gray-300 light:text-gray-700">
            <h1 className="text-3xl font-bold text-white light:text-gray-900">Politique de confidentialité</h1>
            <p className="mt-1 text-xs text-gray-500">Dernière mise à jour : {LAST_UPDATED}</p>

            <p className="mt-6">
                Valorant Smoker est un projet personnel et étudiant, non affilié à Riot Games.
                Cette page explique quelles données le site collecte et ce qu&apos;il en fait.
            </p>

            <h2 className={h2Class}>Données collectées</h2>
            <ul className={ulClass}>
                <li>Ton adresse email, pour créer ton compte et te connecter.</li>
                <li>Ton mot de passe, uniquement sous forme chiffrée (hash bcrypt), si tu crées un compte avec email et mot de passe.</li>
                <li>Ton pseudo, si tu en choisis un.</li>
                <li>Les compositions d&apos;équipe et les layouts de smokes que tu sauvegardes.</li>
            </ul>
            <p className="mt-2">Le site n&apos;utilise ni publicité, ni outil de suivi, et ne vend aucune donnée.</p>

            <h2 className={h2Class}>Connexion avec Google</h2>
            <p>
                Si tu te connectes avec Google, le site reçoit seulement ton adresse email, ton nom et ta photo de profil
                (permissions « email » et « profile »). Seule l&apos;adresse email est enregistrée, pour retrouver ton compte.
                Le site n&apos;a accès à rien d&apos;autre dans ton compte Google.
            </p>

            <h2 className={h2Class}>Cookies</h2>
            <p>
                Un seul cookie est utilisé : le cookie de session qui te garde connecté. Ton choix de thème (clair ou sombre)
                est enregistré dans ton navigateur.
            </p>

            <h2 className={h2Class}>Hébergement</h2>
            <ul className={ulClass}>
                <li>Le site est hébergé par Vercel.</li>
                <li>La base de données est hébergée par Neon (PostgreSQL).</li>
            </ul>

            <h2 className={h2Class}>Ce qui est public</h2>
            <p>
                Les layouts que tu marques comme publics sont visibles par tout le monde sur la page Community, avec ton pseudo
                (ou « Anonymous player » si tu n&apos;en as pas). Ton adresse email n&apos;est jamais affichée.
            </p>

            <h2 className={h2Class}>Durée de conservation et suppression</h2>
            <p>
                Tes données sont gardées tant que ton compte existe. Tu peux modifier ton pseudo, ton email et ton mot de passe
                depuis ta page de profil. Pour supprimer ton compte et toutes ses données, ou pour toute question sur tes données
                (accès, correction, suppression), contacte-moi via <Contact />.
            </p>

            <p className="mt-10">
                <Link href="/" className="text-brand-400 underline">← Retour à l&apos;accueil</Link>
            </p>
        </main>
    );
}
