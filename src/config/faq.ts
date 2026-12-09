import { MAX_DUELISTS, MIN_CONTROLLERS, TEAM_SIZE } from "./game-rules";

// Questions fréquentes : affichées sur /faq et reprises dans les données structurées.
export type FaqItem = { q: string; a: string };

export const FAQ: FaqItem[] = [
    {
        q: "What is Valorant Smoker?",
        a: "A free web tool to plan Valorant strategies: build team compositions for every map and place smoke lineups directly on the minimap.",
    },
    {
        q: "Is it free?",
        a: "Yes. You can browse maps, generate compositions and see community layouts without an account. A free account lets you save your own compositions and smoke layouts.",
    },
    {
        q: "How does the team generator work?",
        a: `Pick a map and the generator builds a ${TEAM_SIZE}-agent composition with at least ${MIN_CONTROLLERS} Controller and no more than ${MAX_DUELISTS} Duelists, based on agents that fit the map. You can also build your team agent by agent.`,
    },
    {
        q: "How do I share a smoke layout?",
        a: "Create a layout in the Smoke Editor of a map, save it and mark it as public. It then appears on the Community page for everyone.",
    },
    {
        q: "Can I sign in with Google?",
        a: "Yes. You can create an account with an email and password, or sign in with your Google account.",
    },
    {
        q: "Will other utilities be added, not just smokes?",
        a: "Yes. Flashes, molotovs, recon abilities and Sentinel setups are planned, so you can plan all of your team's utility in one place.",
    },
    {
        q: "Is this an official Riot Games site?",
        a: "No. Valorant Smoker is a fan project, not affiliated with or endorsed by Riot Games.",
    },
    {
        q: "I found a bug or have an idea. How do I tell you?",
        a: "Open an issue on the project's GitHub page. The site is still in development, so feedback is very welcome.",
    },
];
