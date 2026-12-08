import assert from "node:assert/strict";
import test from "node:test";

// Undeath ("rises as a zombie or skeleton") arrives with the system's Zombie
// and Skeleton as summon profiles, asking which. A spell whose summoning a GM
// has already set, even to nothing, is not touched.

globalThis.game = { settings: { get: () => undefined, register: () => {} } };

const { undeathSummoning, needsUndeathSummoning } = await import("../../scripts/items/undeath-default-summon.mjs");

const pack = { index: [
	{ _id: "zzz", name: "Zombie", img: "z.webp", uuid: "Compendium.shadowdark.monsters.Actor.zzz" },
	{ _id: "sss", name: "Skeleton", img: "s.webp" },
] };

test("Undeath gets Zombie and Skeleton, asking which", () => {
	const s = undeathSummoning(pack);
	assert.equal(s.enabled, true);
	assert.equal(s.creatureSelectionMode, "prompt");
	assert.deepEqual(s.profiles.map(p => [p.creatureName, p.creatureUuid, p.count]), [
		["Zombie", "Compendium.shadowdark.monsters.Actor.zzz", "1"],
		["Skeleton", "Compendium.shadowdark.monsters.Actor.sss", "1"],
	]);
});

test("no setup when the system's monsters are missing", () => {
	assert.equal(undeathSummoning(null), null);
	assert.equal(undeathSummoning({ index: [pack.index[0]] }), null);
});

test("only an unconfigured spell named Undeath qualifies", () => {
	assert.equal(needsUndeathSummoning({ type: "Spell", name: " Undeath ", flags: {} }), true);
	assert.equal(needsUndeathSummoning({ type: "Spell", name: "Undeath", flags: { "shadowdark-extras": { summoning: { enabled: false, profiles: [] } } } }), false);
	assert.equal(needsUndeathSummoning({ type: "Scroll", name: "Undeath", flags: {} }), false);
	assert.equal(needsUndeathSummoning({ type: "Spell", name: "Animate Dead", flags: {} }), false);
});
