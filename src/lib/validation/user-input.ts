import {
    EMAIL_MAX_LENGTH,
    EMAIL_RE,
    MAX_SMOKES_PER_LAYOUT,
    NAME_MAX_LENGTH,
    PASSWORD_MAX_LENGTH,
    PASSWORD_MIN_LENGTH,
    SMOKE_LABEL_MAX_LENGTH,
} from "../../config/input-limits";
import { agents as allAgents } from "../../data/agents";
import { maps } from "../../data/maps";
import { validateTeam } from "../composition/validate-team";
import type { StoredSmoke } from "../../types/valorant";

// Les server actions peuvent être appelées directement, sans passer par l'interface :
// on revérifie donc tout ce que le navigateur envoie.

export function cleanName(raw: unknown): string {
    if (typeof raw !== "string") throw new Error("Invalid name");
    const name = raw.trim();
    if (!name || name.length > NAME_MAX_LENGTH) throw new Error("Invalid name");
    return name;
}

export function checkMapId(raw: unknown): string {
    if (typeof raw !== "string" || !maps.some((m) => m.id === raw)) {
        throw new Error("Unknown map");
    }
    return raw;
}

export function checkAgentIds(raw: unknown): string[] {
    if (!Array.isArray(raw) || !raw.every((id) => typeof id === "string")) {
        throw new Error("Invalid agents");
    }
    const team = raw.map((id) => allAgents.find((a) => a.id === id));
    if (team.some((a) => a === undefined)) throw new Error("Unknown agent");

    const { valid, errors } = validateTeam(team.filter((a) => a !== undefined));
    if (!valid) throw new Error(errors[0] ?? "Invalid team");
    return raw;
}

export function checkSmokes(raw: unknown): StoredSmoke[] {
    if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_SMOKES_PER_LAYOUT) {
        throw new Error("Invalid smokes");
    }
    return raw.map((value): StoredSmoke => {
        if (typeof value !== "object" || value === null) throw new Error("Invalid smoke");
        const s = value as Record<string, unknown>;
        const isCoord = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);
        if (
            typeof s.id !== "string" || s.id.length > 64 ||
            !isCoord(s.x) || !isCoord(s.y) ||
            typeof s.label !== "string" || s.label.length > SMOKE_LABEL_MAX_LENGTH ||
            (s.team !== "attacker" && s.team !== "defender")
        ) {
            throw new Error("Invalid smoke");
        }
        // On ne garde que les champs attendus.
        // Coordonnées en % de l'image, ramenées entre 0 et 100.
        const clamp = (n: number) => Math.min(100, Math.max(0, n));
        return { id: s.id, x: clamp(s.x), y: clamp(s.y), label: s.label, team: s.team };
    });
}

export function isValidEmail(email: string): boolean {
    return email.length <= EMAIL_MAX_LENGTH && EMAIL_RE.test(email);
}

export function isValidPasswordLength(password: string): boolean {
    const bytes = new TextEncoder().encode(password).length;
    return password.length >= PASSWORD_MIN_LENGTH && bytes <= PASSWORD_MAX_LENGTH;
}
