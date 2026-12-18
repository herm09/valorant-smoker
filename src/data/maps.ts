import type { ValorantMap } from "../types/valorant";

export const maps: ValorantMap[] = [
    {
        id: "ascent",
        name: "Ascent",
        image: "/maps/ascent.webp",
        featuredAgents: ["killjoy", "kayo", "jett", "omen", "sage"],
        overview:
            "Ascent is a two-site map set in Venice, Italy, built around a large open Mid that connects both sites through Market. A and B both have mechanical doors that defenders can close to slow a push, so winning Mid often decides the round. Controllers like Omen smoke A Main, Tree or Market to let the team cross safely, while a Sentinel like Killjoy can hold a whole site on her own.",
        smokes: [
            { id: "ascent-1", x: 33, y: 37, label: "B Main",   team: "attacker" },
            { id: "ascent-2", x: 39, y: 27.5, label: "Market", team: "attacker" },
            { id: "ascent-4", x: 72, y: 50, label: "A Main",   team: "defender" },
            { id: "ascent-5", x: 74.5, y: 38, label: "Tree",   team: "defender" },
        ],
    },
    {
        id: "haven",
        name: "Haven",
        image: "/maps/haven.webp",
        featuredAgents: ["jett", "breach", "killjoy", "omen", "skye"],
        overview:
            "Haven, set in Bhutan, is a three-site map with A, B and C. With three sites to defend, defenders are spread thin and rotations are long, which rewards fast executes and fakes. Garage connects Mid to C and is a key area to control. Teams often bring Initiators like Breach or Skye to clear A Long and C Long, and a Controller who can block several entries in the same round.",
        smokes: [
            { id: "haven-1", x: 22, y: 32, label: "A Long",  team: "attacker" },
            { id: "haven-2", x: 50, y: 22, label: "B Main",  team: "attacker" },
            { id: "haven-3", x: 78, y: 32, label: "C Long",  team: "attacker" },
            { id: "haven-4", x: 50, y: 52, label: "Mid",     team: "defender" },
            { id: "haven-5", x: 35, y: 65, label: "A Short", team: "defender" },
        ],
    },
    {
        id: "split",
        name: "Split",
        image: "/maps/split.webp",
        featuredAgents: ["cypher", "viper", "omen", "breach", "raze"],
        overview:
            "Split is a vertical two-site map set in Tokyo, Japan. Ropes let players climb to high ground such as A Heaven, and the narrow Mid, with Mail and Vent, links both sites. Close angles favor aggressive Duelists like Raze, while Viper and Omen are popular to smoke off Heaven and the ramps before a site take.",
        smokes: [
            { id: "split-1", x: 28, y: 38, label: "A Ramps",  team: "attacker" },
            { id: "split-2", x: 50, y: 55, label: "Mid Mail",  team: "defender" },
            { id: "split-3", x: 68, y: 42, label: "B Main",    team: "attacker" },
            { id: "split-4", x: 40, y: 25, label: "A Heaven",  team: "defender" },
            { id: "split-5", x: 62, y: 68, label: "B Vent",    team: "attacker" },
        ],
    },
    {
        id: "bind",
        name: "Bind",
        image: "/maps/bind.webp",
        featuredAgents: ["viper", "breach", "raze", "chamber", "skye"],
        overview:
            "Bind, set in Morocco, has no Mid: the two sites are linked by one-way teleporters instead, which makes fake executes very effective. Narrow entries like A Short, Hookah and B Long are easy to block, so Viper is a classic pick here, with Raze or Breach to clear tight corners and Chamber to hold long angles.",
        smokes: [
            { id: "bind-1", x: 30, y: 40, label: "A Short",    team: "attacker" },
            { id: "bind-2", x: 55, y: 30, label: "A Lamps",    team: "defender" },
            { id: "bind-3", x: 70, y: 38, label: "B Long",     team: "attacker" },
            { id: "bind-4", x: 48, y: 58, label: "Bath",       team: "defender" },
            { id: "bind-5", x: 25, y: 62, label: "A Teleport", team: "defender" },
        ],
    },
    {
        id: "icebox",
        name: "Icebox",
        image: "/maps/icebox.webp",
        featuredAgents: ["viper", "sova", "chamber", "jett", "killjoy"],
        overview:
            "Icebox is a cold, vertical map on an Arctic island. Ziplines cross both sites and stacked containers create angles at many different heights. B is wide and open while A is tighter with high spots like Nest. Viper's wall is a staple to split B, Sova's recon helps clear the many corners, and Chamber or Killjoy lock down a site on defense.",
        smokes: [
            { id: "icebox-1", x: 25, y: 35, label: "A Main",   team: "attacker" },
            { id: "icebox-2", x: 50, y: 48, label: "Mid",      team: "defender" },
            { id: "icebox-3", x: 72, y: 30, label: "B Main",   team: "attacker" },
            { id: "icebox-4", x: 38, y: 20, label: "A Nest",   team: "defender" },
            { id: "icebox-5", x: 62, y: 62, label: "B Yellow", team: "defender" },
        ],
    },
    {
        id: "breeze",
        name: "Breeze",
        image: "/maps/breeze.webp",
        featuredAgents: ["viper", "sova", "chamber", "jett", "fade"],
        overview:
            "Breeze is a tropical island map with large sites and very long sightlines, which makes it one of the best maps for the Operator and for long walls like Viper's. Smokes have to cover wide, open entries such as A Hall and B Main, so teams usually pair Viper with Initiators like Sova or Fade to gather info and a Sentinel like Chamber to hold long angles.",
        smokes: [
            { id: "breeze-1", x: 22, y: 42, label: "A Hall",  team: "attacker" },
            { id: "breeze-2", x: 50, y: 50, label: "Mid",     team: "defender" },
            { id: "breeze-3", x: 75, y: 38, label: "B Main",  team: "attacker" },
            { id: "breeze-4", x: 35, y: 28, label: "A Cave",  team: "attacker" },
            { id: "breeze-5", x: 65, y: 62, label: "B Elbow", team: "defender" },
        ],
    },
    {
        id: "fracture",
        name: "Fracture",
        image: "/maps/fracture.webp",
        featuredAgents: ["breach", "kayo", "viper", "chamber", "raze"],
        overview:
            "Fracture is an H-shaped map where defenders start in the middle and attackers can reach both sides of each site, using a zipline to cross under the map. Because defenders can be pinched from two directions, split pushes and flank control matter more than on most maps. Breach and KAY/O are strong for coordinated entries, with Viper to cut sightlines and Chamber or a Sentinel to watch flanks.",
        smokes: [
            { id: "fracture-1", x: 28, y: 45, label: "A Main",         team: "attacker" },
            { id: "fracture-2", x: 50, y: 30, label: "Attacker Spawn", team: "attacker" },
            { id: "fracture-3", x: 70, y: 45, label: "B Main",         team: "attacker" },
            { id: "fracture-4", x: 40, y: 60, label: "A Rope",         team: "defender" },
            { id: "fracture-5", x: 60, y: 60, label: "B Arcade",       team: "defender" },
        ],
    },
    {
        id: "pearl",
        name: "Pearl",
        image: "/maps/pearl.webp",
        featuredAgents: ["harbor", "fade", "chamber", "jett", "killjoy"],
        overview:
            "Pearl is an underwater city map in Portugal with no special mechanics: no teleporters, ropes or doors. That makes it a pure map of positioning and utility. Mid is long and important for rotations, and both sites have several entrances, so Controllers like Harbor need to plan their smokes for each execute, backed by Fade for info and Killjoy or Chamber on defense.",
        smokes: [
            { id: "pearl-1", x: 28, y: 42, label: "A Main",    team: "attacker" },
            { id: "pearl-2", x: 50, y: 55, label: "Mid Plaza",  team: "defender" },
            { id: "pearl-3", x: 72, y: 42, label: "B Main",    team: "attacker" },
            { id: "pearl-4", x: 38, y: 25, label: "A Art",     team: "defender" },
            { id: "pearl-5", x: 62, y: 25, label: "B Link",    team: "attacker" },
        ],
    },
    {
        id: "lotus",
        name: "Lotus",
        image: "/maps/lotus.webp",
        featuredAgents: ["brimstone", "breach", "chamber", "jett", "skye"],
        overview:
            "Lotus, set in India, is a three-site map with A, B and C, rotating doors that make noise when used, and a destructible wall. Three sites spread defenders thin, so fast rotations and good information decide rounds. Brimstone's quick smokes help hit a site fast, while Breach and Skye clear tight entries like A Rubble and C Mound.",
        smokes: [
            { id: "lotus-1", x: 22, y: 48, label: "A Main",   team: "attacker" },
            { id: "lotus-2", x: 50, y: 25, label: "B Main",   team: "attacker" },
            { id: "lotus-3", x: 78, y: 48, label: "C Main",   team: "attacker" },
            { id: "lotus-4", x: 36, y: 62, label: "A Rubble", team: "defender" },
            { id: "lotus-5", x: 64, y: 62, label: "C Mound",  team: "defender" },
        ],
    },
    {
        id: "sunset",
        name: "Sunset",
        image: "/maps/sunset.webp",
        featuredAgents: ["harbor", "fade", "chamber", "neon", "gekko"],
        overview:
            "Sunset, set in Los Angeles, is a two-site map with a contested Mid that links A and B through Market. Controlling Mid opens fast rotations and splits, so teams fight for it early in the round. Sites are fairly compact, which makes smokes from Harbor, Gekko's utility and Sentinel setups from Chamber very effective.",
        smokes: [
            { id: "sunset-1", x: 25, y: 40, label: "A Main",     team: "attacker" },
            { id: "sunset-2", x: 50, y: 52, label: "Mid Market",  team: "defender" },
            { id: "sunset-3", x: 75, y: 38, label: "B Main",      team: "attacker" },
            { id: "sunset-4", x: 38, y: 25, label: "A Lobby",     team: "attacker" },
            { id: "sunset-5", x: 62, y: 65, label: "B Alley",     team: "defender" },
        ],
    },
    {
        id: "abyss",
        name: "Abyss",
        image: "/maps/abyss.webp",
        featuredAgents: ["clove", "jett", "fade", "killjoy", "gekko"],
        overview:
            "Abyss has no walls on its outer edges: players can fall off the map, which changes how you position near ledges and drops. It has two sites linked by a Mid. Smokes that cut sightlines across gaps, like Clove's, are very useful, and Initiators such as Fade or Gekko help clear corners before you commit to a site.",
        smokes: [
            { id: "abyss-1", x: 28, y: 38, label: "A Main", team: "attacker" },
            { id: "abyss-2", x: 50, y: 50, label: "Mid",    team: "defender" },
            { id: "abyss-3", x: 72, y: 38, label: "B Main", team: "attacker" },
            { id: "abyss-4", x: 38, y: 62, label: "A Drop", team: "defender" },
            { id: "abyss-5", x: 62, y: 62, label: "B Drop", team: "defender" },
        ],
    },
];
