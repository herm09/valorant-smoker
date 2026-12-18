import type { Agent, ValorantMap } from "../../types/valorant";

// Agents conseillés d'une map, dans l'ordre de `featuredAgents`.
export function getFeaturedAgents(map: ValorantMap, agents: Agent[]): Agent[] {
    return map.featuredAgents
        .map((id) => agents.find((a) => a.id === id))
        .filter((a): a is Agent => a !== undefined);
}

// Noms des smoke spots de la map, sans doublons.
export function getSmokeLabels(map: ValorantMap): string[] {
    return [...new Set(map.smokes.map((s) => s.label))];
}

export function mapPageTitle(map: ValorantMap): string {
    return `${map.name}: best team comp & smoke spots`;
}

// Description propre à chaque map (agents conseillés + smoke spots),
// pour que Google ne voie pas 11 pages presque identiques.
export function mapPageDescription(map: ValorantMap, agents: Agent[]): string {
    const agentNames = getFeaturedAgents(map, agents).map((a) => a.name).join(", ");
    const spots      = getSmokeLabels(map).join(", ");
    return `Best Valorant team comp for ${map.name}: ${agentNames}. Plan your smokes on ${spots}, then save and share your strat. Free.`;
}
