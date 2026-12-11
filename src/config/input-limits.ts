// Limites appliquées côté serveur aux données envoyées par les utilisateurs.
// Les champs du formulaire utilisent les mêmes valeurs (maxLength).

export const NAME_MAX_LENGTH = 60;
export const SMOKE_LABEL_MAX_LENGTH = 30;
export const MAX_SMOKES_PER_LAYOUT = 50;

// bcrypt ne prend en compte que les 72 premiers octets d'un mot de passe.
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 72;

export const EMAIL_MAX_LENGTH = 254;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
