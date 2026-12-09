// Données structurées (schema.org) lues par Google pour mieux comprendre la page.
type Props = { data: Record<string, unknown> };

export default function JsonLd({ data }: Props) {
    return (
        <script
            type="application/ld+json"
            // Le contenu vient de nos propres données, jamais de l'utilisateur.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}
