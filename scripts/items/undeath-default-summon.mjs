/**
 * Undeath comes ready to summon.
 *
 * The spell reads "it rises as a zombie or skeleton", and Extras has had the
 * pieces for that since 6.12.0 (ask which creature, join on the caster's
 * initiative), but every Undeath still arrived with an empty creature list.
 * A spell named Undeath with no summoning config at all gets the system's
 * Zombie and Skeleton, asking which one. A spell whose summoning a GM has
 * touched, even to empty it, is left alone.
 */

import { MODULE_ID } from "../shared/module-id.mjs";
import { FEATURE_IDS, isFeatureEnabled } from "../settings/feature-gates.mjs";

const SPELL_NAME = "undeath";
const MONSTER_PACK = "shadowdark.monsters";
const CREATURES = ["Zombie", "Skeleton"];

/** Summoning flag for Undeath, or null when the system's monsters are missing. */
export function undeathSummoning(pack = game.packs.get(MONSTER_PACK)) {
	const profiles = [];
	for (const name of CREATURES) {
		const entry = pack?.index?.find(e => e.name === name);
		if (!entry) return null;
		profiles.push({
			creatureUuid: entry.uuid ?? `Compendium.${MONSTER_PACK}.Actor.${entry._id}`,
			creatureName: name,
			creatureImg: entry.img ?? "",
			count: "1",
			displayName: "",
		});
	}
	return { enabled: true, creatureSelectionMode: "prompt", profiles };
}

/** True for an Undeath spell nobody has configured a summon for. */
export function needsUndeathSummoning(item) {
	return item?.type === "Spell"
		&& item.name?.trim().toLowerCase() === SPELL_NAME
		&& item.flags?.[MODULE_ID]?.summoning === undefined;
}

export function registerUndeathDefaultSummon() {
	Hooks.on("preCreateItem", item => {
		if (!isFeatureEnabled(FEATURE_IDS.SPELL_ACTIVITY) || !needsUndeathSummoning(item)) return;
		const summoning = undeathSummoning();
		if (summoning) item.updateSource({ [`flags.${MODULE_ID}.summoning`]: summoning });
	});

	// Undeath spells already in a world from before this existed.
	Hooks.once("ready", async () => {
		if (!game.user.isGM || !isFeatureEnabled(FEATURE_IDS.SPELL_ACTIVITY)) return;
		const summoning = undeathSummoning();
		if (!summoning) return;
		const items = [...game.items, ...game.actors.contents.flatMap(a => a.items.contents)];
		for (const item of items.filter(needsUndeathSummoning)) {
			try {
				await item.update({ [`flags.${MODULE_ID}.summoning`]: summoning });
			}
			catch(err) {
				console.warn(`${MODULE_ID} | Could not set up Undeath's summon on ${item.uuid}`, err);
			}
		}
	});
}
