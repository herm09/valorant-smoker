import { prisma } from "./db";

// Retrouve le compte lié à un email Google, ou le crée (sans mot de passe).
// Si un compte email/mot de passe existe déjà avec le même email, il est réutilisé,
// car Google a vérifié que la personne possède bien cette adresse.
// Le mot de passe de ce compte est alors effacé : l'inscription par email ne vérifie
// pas l'adresse, donc quelqu'un d'autre a pu créer ce compte avec l'email de la personne
// avant elle, et garder ainsi un accès. La personne peut redéfinir un mot de passe
// depuis son profil.
export async function findOrCreateGoogleUser(rawEmail: string): Promise<{ id: string; email: string }> {
    const email = rawEmail.trim().toLowerCase();
    return prisma.user.upsert({
        where:  { email },
        update: { password: null },
        create: { email },
        select: { id: true, email: true },
    });
}
