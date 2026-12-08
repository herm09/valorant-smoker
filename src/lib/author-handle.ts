// Nom affiché publiquement pour l'auteur d'un layout.
// On n'affiche jamais l'email (même partiellement) : pseudo ou nom générique.
export const ANONYMOUS_AUTHOR = "Anonymous player";

export function getAuthorHandle(username: string | null): string {
    return username ?? ANONYMOUS_AUTHOR;
}
