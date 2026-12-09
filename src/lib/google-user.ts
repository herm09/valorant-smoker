import { prisma } from "./db";

// Retrouve le compte lié à un email Google, ou le crée (sans mot de passe).
// Si un compte email/mot de passe existe déjà avec le même email, il est réutilisé :
// Google a vérifié que la personne possède bien cette adresse.
export async function findOrCreateGoogleUser(rawEmail: string): Promise<{ id: string; email: string }> {
    const email = rawEmail.trim().toLowerCase();
    return prisma.user.upsert({
        where:  { email },
        update: {},
        create: { email },
        select: { id: true, email: true },
    });
}
