import { maps } from "../../data/maps";
import { agents } from "../../data/agents";
import { MAX_DUELISTS, MIN_CONTROLLERS, TEAM_SIZE } from "../../config/game-rules";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../../config/site";

// /llms.txt : résumé du site pour les assistants IA (format https://llmstxt.org).
export const dynamic = "force-static";

export function GET(): Response {
    const mapLines = maps
        .map((map) => `- [${map.name}](${SITE_URL}/maps/${map.id}): team compositions and smoke lineups for ${map.name}`)
        .join("\n");

    const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

${SITE_NAME} is a free fan-made web tool (not affiliated with Riot Games) for Valorant players. It covers ${maps.length} maps and ${agents.length} agents.

Main features:
- Generate a balanced ${TEAM_SIZE}-agent team composition for a map (at least ${MIN_CONTROLLERS} Controller, at most ${MAX_DUELISTS} Duelists), or build one manually.
- Visualize smoke lineups for attack and defense directly on the map.
- Save compositions and smoke layouts with a free account, and share smoke layouts with the community.
- Coming soon: flashes, molotovs, recon and Sentinel setups, to plan all of a team's utility, not only smokes.

## Main pages
- [Home](${SITE_URL}/): what the site does, features, maps and upcoming features
- [Community smoke layouts](${SITE_URL}/community): smoke layouts shared by players
- [FAQ](${SITE_URL}/faq): frequently asked questions (generator, smokes, accounts, upcoming features)

## Maps
${mapLines}

## Optional
- [Privacy policy](${SITE_URL}/privacy)
`;

    return new Response(body, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
