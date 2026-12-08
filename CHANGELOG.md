# Changelog

All notable changes to this fork of `shadowdark-extras` are documented here.

Format based loosely on [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

### Added

- **Undeath comes ready to summon.** A spell named Undeath now arrives with the system's Zombie and Skeleton in its Summonings, set to ask which one, so casting it raises one undead with no setup. Undeath spells already in a world get the same the next time the GM loads it. A spell whose summoning you have already set, even emptied, is left alone.

## [7.0.0] — 2026-11-20 — Updates reach worlds on 6.90 again

### Changed

- **The version jumps to 7.0.0 so everyone still on 6.90 gets updates again.** An old build was numbered 6.90, and Foundry reads 6.90 as newer than 6.18.3, so worlds that installed it were never offered a later release. On Shadowdark 4.x that build breaks monster attacks clicked from the Shadowdark Enhancer crawl strip ("Action failed"). 7.0.0 is above 6.90, so Check for Updates offers it again. Nothing else changes with the number.

## [6.18.3] — 2026-11-11 — Works with Shadowdark 4.1.0

### Fixed

- **Works with Shadowdark 4.1.0.** Shadowdark 4.1.0 is now the verified system version.
  - Extras' preset effects (resistance, immunity, damage dice, silenced and the rest) are created as overrides again instead of adds.
  - Lighting a torch from the party sheet lights the party token instead of setting it to zero, and the party token keeps its torch flicker.
  - A weapon with both Extras' Momentum and the system's new exploding-damage effect no longer explodes twice.
  - NPCs with the new Double Close move show it by name in the journal display.

### Changed

- **With Shadowdark Enhancer active, Extras no longer adds a second "Party" to the Create Actor dialog.** The Enhancer has its own Party, so the dialog offers one. Extras on its own, or next to an Enhancer without a native Party, still offers it, and Parties already made keep their sheet. The "Create Party from selected tokens" button in the tray is unchanged.
- **Three duplicate tiles leave the Hex Painter palette.** Blank2, a second Blank and "Desert1 - Copy" (the same image as Desert1) are gone, along with one unused image, 0.32 MB in all. A scene painted with one of those three tiles shows it as missing; repaint those hexes with Blank or Desert1.

## [6.18.1] — 2026-10-14 — A hidden location no longer bakes as a hole

6.18.0 was cut before the ground fill and the Enhancer hand-off below landed, so this is the first release that carries them. Read the [6.18.0 notes](https://github.com/DimitroffVodka/shadowdark-extras/releases/tag/v6.18.0) for what else changed since 6.17.1. Both changes act only with the Shadowdark Enhancer at API 1.31.0 or later; without it, a bake and a baked map are exactly as in 6.18.0.

### Changed

- **A baked map is drawn by the Shadowdark Enhancer where the Enhancer can draw it.** From Enhancer API 1.31.0, which reports that it owns baked maps, Extras no longer takes the scene's manager slot or draws its keyed locations where the Enhancer also runs the scene's fog: the Enhancer draws the same ground and the same sprites, each location clipped to its own hex so its raised edge no longer hangs over the hex south of it. *Bake map for play* and the baked scene's flags are unchanged. With no Enhancer, one older than API 1.31.0, or a scene whose fog is Extras' own, Extras draws the map exactly as before.

### Fixed

- **A hidden location no longer bakes as a hole.** A bake draws each keyed location as a sprite and leaves its hex empty, which the Enhancer's fog turned into a blank gap showing exactly where every undiscovered location was. With Enhancer API 1.31.0 or later, *Bake map for play* now has the Enhancer put one plain terrain tile under each keyed hex first (the picture its nearest same-terrain neighbour wears, the terrain from the scene's own book), bakes with it, and takes those tiles away again, so the painted map is left as it was. Hexes the Enhancer finds no ground for are counted in a warning, not guessed. A bake the Enhancer itself starts from its *Bake map* button lays the ground first, so there Extras adds nothing and removes nothing. Without the Enhancer, or with an older one, a bake is unchanged.

## [6.18.0] — 2026-10-14 — Painted tiles are dealt at random and kept; bakes choose their quality and export the map; hex.bakeMap and the tile pool join the hex API

### Added

- **A bake says what it weighs, before and after.** The *Bake Map Background* dialog now reports both sides of the change: what the scene's tiles load today — the distinct texture files, counted, with their total bytes measured by HEAD requests and cached across sessions — and what the bake will replace them with, estimated from measured flattens (0.25 bytes per pixel at quality 0.9 tracks the Western Reaches map's real 12.3–13.0 MB bakes within a few percent). The completion notification then reports the file's actual size. A host that answers no content-length gets the file count alone — the dialog never guesses a total.
- **A running bake shows its steps.** While *Bake Map Background* works — a minute or more on large maps — a small progress card tracks it: the current step in words (loading textures, rendering, encoding, saving to the server, replacing the tiles, per piece), a bar that advances as each real step finishes, live texture-loading counts ("214 of 387 texture files loaded"), and a ticking elapsed clock. The browser reports no progress for its own webp encode, so the card never fakes a crawl — it shows what is happening and that it is still happening, in place of a silent minute that reads as a freeze.
- **The hex background bake can trade size for detail — and asks which you want.** *Bake Map Background* offers **Low, Medium, High and Max right in its confirm dialog**, each priced before you pick: the bake's dimensions, its scale against the full map and the estimated file size — and the pick is remembered as the next dialog's default. Low, Medium (the previous fixed cap) and High are one image with the longest side bounded at 4096, 8192 or 12288 px (the renderer's 16384 px texture limit can bound High further), never past full size, so a map already under the chosen cap bakes at native resolution. **Max is full resolution, split into pieces:** a single image cannot exceed what the browsers' webp encoders actually survive (150 MP — measured: Firefox refuses a 201 MP canvas-to-webp outright while a loaded tab under Chromium ground for minutes and produced nothing) or the renderer's 16384 px texture side, so Max bakes a map as however many image tiles both walls require — the Western Reaches map bakes as two 14262×9536 images, locked so canvas drags cannot nudge them out of place — and Restore takes the pieces away again. The progress and completion notifications state the size, piece count and actual file size of the bake, so nothing about a large map's output is discovered only on the canvas. Everything else about the bake and its Restore is unchanged.
- **The map can be exported as an image file, for looking at outside Foundry — at full light, whatever the time of day.** An *Export Map Image* button beside *Bake Map Background* renders the scene's map to webp and delivers it two ways: saved under `map-exports/` in the user data folder, and downloaded to the browser, so a hosted world exports onto the user's own machine too. Nothing about the scene changes — no tiles, no background, no flags — which also makes it the safe way to see what a bake would produce before running one. It asks the same priced quality question as a bake (Max splits a large map into pieces exactly the same way), exports a flattened scene's existing files instead of re-rendering, and both it and a bake draw the art as fully lit: the environment overlays — darkness, coloration, illumination — are excluded from the capture, so a night scene does not export as a night picture.

### Changed

- **A painted hex's tile is dealt at random and kept, not worked out from its position.** Each hex draws from its terrain's pool, never the tile of a hex that touches it (when the pool has another), the least-used tiles first, and the draw is saved on the scene. The old place-based formula was a poor scatter and the same on every map: with a pool of 17 the whole of a row came out as one tile (Salt Flats), and pools of 6, 8 and 12 repeated along a diagonal (jungle, lava, swamp). Now every map gets its own picture, and it stays put: `repaintHexTiles` leaves a hex on its saved tile while its terrain still draws it, and takes another when the terrain moves or the hex entry says `reshuffle: true`; `buildHexcrawl` over a scene of the same name carries the replaced scene's deal, takes an explicit `layout` (from the new `hex.getPaintLayout(sceneId)`), or `reshuffle: true` for a fresh deal. Scenes painted before this have no saved deal and keep every tile until a hex is repainted.

- **`hex.bakeMap(sceneId)` bakes a painted map without the sidebar menu.** "Bake map for play" only appears while Tile Flatten is on, so a world that keeps Tile Flatten off could not reach the bake from the interface. The call runs the same bake and returns the new scene's id and name; it needs the GM's own client (a GPU), and takes about a minute.
- **A hex's tile can be chosen, and the choices of a terrain read.** `hex.getTilePool(terrain)` lists the tiles a terrain is dealt, and a `repaintHexTiles` entry may carry `tile`: that exact catalogue tile, kept as ground (so a bake still draws it as terrain, which `art` would not) and saved in the deal. A tile from another terrain's pool is pinned and survives a repaint of the same terrain until the hex's terrain moves or the entry says `reshuffle: true`. This is what a hex-by-hex tile picker is built on.

### Fixed

- **A terrain rule no longer paints another location's own picture.** The volcano rule matched `657_Extinct_Volcano.webp`, which is hex 657's keyed illustration, because it shares a word with the rule. Terrain and settlement rules now draw only from the Specials folder's unnumbered tiles.
- **Baking right after Restore Hexagons no longer captures blank tiles.** Restored tiles' textures resolve asynchronously, and a bake that rendered before they landed wrote a flat, empty background. The bake now preloads the scene's distinct tile texture sources — one load per file, through the same cache the sprites use — before it renders.
- **A baked map no longer shows every keyed location from the first turn when Shadowdark Enhancer runs the hex fog.** The baked copy asked only Extras' own fog whether to show a keyed location, and Extras stands down on a map the Enhancer owns, so players saw all of them before the party had been anywhere. The art now follows the Enhancer's own disclosure: a location appears once the party has been to the hex or the GM has revealed it, the same moment its map pin does, and stays hidden if the Enhancer cannot say. The GM still sees every location, faded for hexes the viewed party has not visited. A map the Enhancer does not own is unchanged. The Enhancer fires a hook when its fog redraws ([shadowdark-enhancer#490](https://github.com/DimitroffVodka/shadowdark-enhancer/issues/490)); until that ships, the map refreshes from the Enhancer's own record updates.
- **Clicking an NPC feature's name on the NPC sheet posts its card again.** On Shadowdark 4.0.6 the click ran the feature's macros and activities but posted nothing to chat, so a feature with no macro appeared to do nothing. NPC Special Attacks with no attack bonus and the token toolbar's NPC button went through the same path and were silent too. The card is now posted first, then the macros and activities run. Introduced in 6.10.28.
- **Salt Flats and Lava Fields art is no longer filed under the wrong terrain.** Foundry's FilePicker lists a folder's name percent-encoded, so those two folders arrived as `Salt%20Flats` and `Lava%20Fields` and matched no terrain pool. Their tiles spilled into the shared pool that other terrains draw from at random, and the terrain's own rule found nothing of its own and always fell back. The folder name is now decoded when the tree is scanned, and again when a cached catalogue is read, so a world that has already scanned those folders is repaired without waiting for the catalogue to be invalidated. Hexes already painted keep what the old code gave them until they are repainted: fallback art stays, and a hex painted from one of these folders keeps its encoded terrain label (`Salt%20flats`).

## [6.17.1] — 2026-10-11 — Curated art resolves on The Forge; beaches follow coast features

### Fixed

- **Curated tile art from a published dataset is no longer refused as unknown on a CDN-hosted world, The Forge included.** A CDN host's FilePicker lists a module's files as absolute asset URLs (`https://assets.forge-vtt.com/<id>/modules/shadowdark-extras/…`) while a dataset names the same tile module-relative, so catalogue membership missed and `buildHexcrawl` (and a repaint) failed the whole map with *unknown art …; use a tile from getColoredTiles()* on every curated hex even though the tile ships. The key now ignores the asset-URL prefix the same way it already ignored the module prefix.
- **Painted beaches follow a hex's coast feature.** A water hex beside land kept its beach whatever the hex records said, so a coast mark added or removed on a hex — the Enhancer's Hex Tagger writes a `coast` feature per land hex beside water — changed the tooltip pill and nothing on the map. While any record carries a coast feature, beach and ice pieces are laid only on the water/land pairs it picks out, with a mark on either side of the pair counting; a scene whose records carry none keeps the terrain-derived shore, so maps built without the Enhancer are unchanged. A new call, `game.shadowdarkExtras.hex.repaintCoasts(sceneId, nums?)`, removes the beaches of the named hexes' shores and lays them again from the current records (the whole scene when `nums` is omitted), and `repaintHexTiles` redoes the beaches it already touches by the same rule. ([#219](https://github.com/DimitroffVodka/shadowdark-extras/issues/219))

## [6.17.0] — 2026-10-11 — A volcano no longer paints as lava

### Fixed

- **A volcano no longer paints as lava.** Terrain `lava` could fall back to `Specials/lava.webp`, which is a volcano, while a cached tile catalogue predates the Lava Fields folder. The fallback is now only the three `Hex - Lava Field` Specials tiles. Hexes already painted with it keep it until they are repainted.

## [6.16.1] — 2026-10-11 — Damage spends temporary HP first

6.16.0 was published as a pre-release and held back, so this is the first release that carries everything in it. Read the [6.16.0 notes](https://github.com/DimitroffVodka/shadowdark-extras/releases/tag/v6.16.0) for what changed since 6.15.0.

### Fixed

- **Damage applied by Extras spends temporary HP first.** The damage card's Apply Damage button, auto-applied ones included, and aura, template, duration-spell and focus-spell ticks previously wrote HP without spending a pool in front of it, such as the Shadowdark Enhancer's. They now spend the final damage (after resistance, immunity and Glassbones) through the Enhancer's optional pool API, then await any HP overflow write. Healing never touches the pool. Without the Enhancer, each path retains its original HP clamp and awaited write. ([#215](https://github.com/DimitroffVodka/shadowdark-extras/issues/215))

## [6.16.0] — 2026-10-11 — Hexcrawl maps and Hexer import, Enhancer-driven camps and carousing, party quests, V2 party sheets

### Added

- **A published hex layout can start one row down.** `grid.topRows` (`0` or `1`) keeps one whole Foundry row above a print whose first row is full hexes, so the raised columns' first hex is no longer half off the scene. `adoptHexcrawl` and `buildHexcrawl` take it, every published number maps through it, and Zine coordinates leave the row above unlabelled. A grid key Extras does not know is now refused instead of silently dropped, and `api.hex.gridFields` lists the keys this build accepts so a caller can check before sending `topRows`. A layout stored without it reads, writes and labels exactly as before. ([#202](https://github.com/DimitroffVodka/shadowdark-extras/issues/202))
- **A colored hexcrawl build puts the book's journal entries on its keyed hexes.** A dataset hex may carry `journal: { entryId, pageId }`; the build places a map note on that hex for each page the world holds, so the color map opens the same entries as the tagged print scene. A page the world lacks is skipped, and the build summary reports `journalNotes` when any were made.
- **Zine coordinates follow Shadowdark Enhancer's hex numbers.** On a scene the Enhancer's Hex Tagger has numbered, such as one made with *Hex map from image*, Map Coordinates in Zine mode writes the number the Tagger shows on each hex, so the map, the Tagger and the keyed-hex journal pages agree. It does not guess: the frame around the map gets no label, and the top and left headings come from the same numbers. Moving the anchor hex in the Tagger redraws the Zine labels with no reload. The modifier-click label uses them too. A scene with a published hexcrawl layout, a scene the Enhancer has not numbered, no Enhancer, and an Enhancer older than 1.26.0 label exactly as before, and the lettered styles are unchanged. ([#195](https://github.com/DimitroffVodka/shadowdark-extras/issues/195))
- **The camp says what each task rolls, and rolls in one pass.** Under each camper's Task select, the camp window shows the task's own description, as edited in Configure Activities, and one line of what it rolls, such as `WIS · DC 12`: `DC 18` for Hunt on a harsh day, and a note on a campfire task while there is no campfire. It follows the Task and Ability selects, and the summary card repeats it. A new world setting, **Camp rolls** (`campingRollMode`), defaults to **Instant**: the tasks and dawn's CON checks roll every camper at once, with the modifiers and advantage the roll overlay uses, and post one chat card per task instead of opening a full-screen overlay for each. **Cinematic** keeps the overlays. A Party sheet task header rolls the same way when a GM clicks it. The order of the camp, its DCs and its results are unchanged, and `api.camping.open` and `api.camping.dawn` reply as before. ([#197](https://github.com/DimitroffVodka/shadowdark-extras/issues/197))
- **A hex fog API.** `api.hex.isPositionRevealed(scene, point)` says whether Hex Fog shows the hex under a point on any scene, for any user, so Shadowdark Enhancer can keep an unhidden monster in an unexplored hex off a player's screen. `api.hex.revealFrom(sceneId, tokenId)` reveals around a token where it stands, as a move would, so a dawn's excellent weather adds its extra ring and a storm removes nothing. `api.hex.setFogEnabled(sceneId, on)` and `api.hex.isFogEnabled(sceneId)` turn a scene's fog on and read it. The namespace now exists whenever Hex Fog is enabled, not only Hex Painter. ([#185](https://github.com/DimitroffVodka/shadowdark-extras/issues/185))
- **Rumors heard update live.** With Shadowdark Enhancer's rumor generator, the party sheet's Quests tab re-renders when the Rumors Heard ledger changes, so rumors the GM gives appear in an open sheet without any other redraw. ([#183](https://github.com/DimitroffVodka/shadowdark-extras/issues/183))
- **Overland camps in the book's order.** `api.camping.open({ deferRest: true })` runs only the camp: the tasks, Firewood first, and the rations. With no fire after Firewood, the GM is asked whether to burn 3 torches before the starred tasks, which are named. The rest waits on the party actor, as a disabled effect. `api.camping.dawn({ party, interrupted })` finishes it at dawn. When the night interrupted the rest, those who ate roll CON at DC 12, unless they succeeded at Bed Down. Then the rest's benefits, the task benefits and Cook's HP apply, and the summary says whether the rest was interrupted. The dawn claims the rest before any roll by deleting that effect, which Foundry's server lets only one caller do, so neither two GMs nor one GM in two tabs can grant it twice: a second call in the same tab gets the same reply, and a call anywhere else finds nothing pending. Canceled or failed checks put it back for another try. Only the active GM finishes a rest. A failure while the rest is applied is reported and final, never replayed. Without `deferRest`, the rest window is unchanged. ([#186](https://github.com/DimitroffVodka/shadowdark-extras/issues/186))
- **Overland travel integration.** With Shadowdark Enhancer, the Party Weather button uses its stored weather and Predict rerolls, and the Travel tab shows its read-only date, weather and hex budget instead of the speed selector. The GM-only `api.camping.open` hands Overland to the existing rest window with harsh-climate Hunt rules, whole meals, mount feeding, starvation stat damage and caller-controlled clock advancement. Failed dialogs settle the handoff, changed supplies cannot grant unpaid recovery, and partially applied camps stop with a manual-recovery warning instead of being replayed, even if error reporting fails. Refused weather rerolls preserve Predict; an unconfirmed Predict payment after a successful reroll warns the GM to reconcile the use manually. Custom weather tables and the Party sheet's own rest rules are unchanged. ([#163](https://github.com/DimitroffVodka/shadowdark-extras/issues/163))
- **Western Reaches hex visibility.** With configured Shadowdark Enhancer visibility rules, current weather and hex terrain, party-token movement uses night, weather and elevation to set its near radius. Mountains block sight, even from another mountain; clear daytime also reveals distant mountains as terrain only. Near discovery reveals the keyed name while keeping undiscovered features and hidden notes private. Other tokens and incomplete or absent Enhancer data retain the existing radius rules. ([#152](https://github.com/DimitroffVodka/shadowdark-extras/issues/152))
- **Carousing takes time.** Resolving an outing advances the world clock by the selected tier's event bonus plus the holiday's base event bonus in days, with a minimum of one day, in both Original and Expanded modes. With Shadowdark Enhancer's off-duty clock API, carried torches go out without losing their remaining burn time; a refusal never falls back to a plain clock move. Without that API, Foundry advances time normally. The log records the clock result, and an unconfirmed move warns the GM without suppressing the results. ([#151](https://github.com/DimitroffVodka/shadowdark-extras/issues/151))
- **Redo or carouse again.** Redo replaces the current outing's rolls and log entry without paying or spending time again, reversing automatic Expanded XP, renown and notes first. It is unavailable after an Original outcome is applied, after relevant sheet values or participants change, or for older outings without a redo record. Carouse Again starts a new paid outing, retaining the overridable warning for participants who caroused within 14 real days. Reset clears setup only; it does not rewind time, refund coins or undo outcomes.
- **Quests on the party sheet.** With Shadowdark Enhancer installed, the party sheet has a Quests tab listing the party's quests and its members' personal ones from Enhancer's quest log, grouped by status with their objectives, and Rumors heard below them once Enhancer keeps a rumor ledger. Each player can also turn on a small movable Quest Tracker with the party's active quests. Both are read-only and follow Enhancer's changes as they happen; the GM alone sees Hidden quests. `api.party.list()` and `api.party.members(party)` expose the party reads. ([#150](https://github.com/DimitroffVodka/shadowdark-extras/issues/150))
- **Roads and rivers on hex maps.** The Hex Painter's Roads & Rivers mode draws Road, River or Both across a hex map. Left-drag adds hexes, filling in any the drag skipped; right-click removes one; Shift-click between two hexes blocks or restores the link between them. **Create** saves the whole network, forks, loops and separate systems included, with roads drawn over rivers, and **Undo** takes it back. ([#143](https://github.com/DimitroffVodka/shadowdark-extras/pull/143))
- **Hand-drawn road and river art.** Roads & Rivers has a new default style, *Hand-drawn art*, which lays the module's own hex path pieces cell to cell, turned to fit each hex, instead of drawing a stroke. It works for rivers as well as roads, and a river that stops beside water runs on into it.
- **Bake map for play.** A GM can right-click a painted or tagged hex map in the Scenes sidebar and pick **Bake map for play**. This makes a "(baked)" copy whose ground is an image pyramid: the map loads only the pieces on screen, at the detail the zoom needs, so a map of thousands of tiles opens and pans smoothly on a weak device. Keyed locations stay as their own art, shown by the hex fog as before, and the copy keeps the source's hex records. The source scene is untouched. Only a hex map with a single level can be baked. ([#175](https://github.com/DimitroffVodka/shadowdark-extras/issues/175))
- **Bake Map Background.** The Hex Painter can bake a painted map's tiles, roads and rivers into one scene background image, scaled down to fit your graphics card when the map is very large, so the scene carries one image instead of thousands of tiles. On a baked map the same button restores the tiles.
- **Import Hexer JSON.** **Hexes → Import Hexer JSON** builds a painted hexcrawl scene from a Hexer v6 map: its terrain, roads and rivers. What Shadowdark Extras has no equivalent for, such as partial fog and per-edge restrictions, is kept in each hex's GM notes.
- **Beaches and ice along the coast.** A hexcrawl built from a dataset lines every water hex beside land with beach pieces, and arctic sea with ice floats. Repainting a hex moves them to match.
- **A hexcrawl API.** `game.shadowdarkExtras.hex` builds a painted hexcrawl scene from a dataset keyed by the map's own printed hex numbers, including maps numbered from 0000, a clipped first row, or columns that end a row short. It also updates hex records without rebuilding (`upsertHexRecords`), repaints named hexes (`repaintHexTiles`), and lists the Specials tiles (`getSpecialTiles`) and zone colours (`getZoneColors`). A keyed village, town, city or city-state paints as its settlement tile, a hex can name its exact tile art, and `networks.spanning` keeps an area-derived river network from closing into loops. See the Developer API page. Shadowdark Enhancer's Hex Tagger uses it to hand its hex data over.
- **Hexcrawl data on a map you already have.** `game.shadowdarkExtras.hex.adoptHexcrawl(sceneId, { grid })` gives an existing scene, such as a publisher's printed map, the layout a built hexcrawl carries. Hex records, the hover tooltip, the hex explorer, fog and coordinates then work on the print itself, with nothing painted over it. Shadowdark Enhancer uses it to send its hex data to the map a GM already plays on. ([#147](https://github.com/DimitroffVodka/shadowdark-extras/issues/147))
- **Read hex records back.** `game.shadowdarkExtras.hex.getHexRecords(sceneId, nums?)` returns a scene's hex records as copies, keyed by the map's own hex numbers, so Shadowdark Enhancer can merge into what a hex already holds instead of reading Extras' storage. ([#157](https://github.com/DimitroffVodka/shadowdark-extras/issues/157))
- **Grinder Mode for the camping rest.** A new world setting (core rulebook p. 111) with **Grinder hit dice**, 1 to 4, beside it. A rested camper adds a roll of that many class hit dice to current HP, up to maximum, with advantage on each die for a Stout character. They roll `1d4`, and the player picks that many lost spells to regain; the GM picks when the player is not connected. Class abilities and wand spells still refresh in full. With Shadowdark Enhancer installed, every camping rest also heals stat damage: all of it normally, 1 point per ability in Grinder Mode. Enhancer's Modes of Play window shows both settings. ([#149](https://github.com/DimitroffVodka/shadowdark-extras/issues/149))
- **More zone colours, and any colour.** The Hex Editor's zone swatches add Lime, Green, Forest, Olive, Cyan, Navy, Lavender, Maroon, Sand and Black, and a colour picker next to them sets any colour beyond those.
- **Carousing limits by settlement.** The carousing window has a Settlement choice, filled in from the settlement on the party token's hex, which the GM can change. Tiers that cost more than the settlement allows are disabled, and the limit is shown. The limits come from Shadowdark Enhancer's rules data when it has them, and otherwise from four Carousing Limit settings, one per kind of settlement. Those ship empty, which means no limit, until the GM fills them in. ([#151](https://github.com/DimitroffVodka/shadowdark-extras/issues/151))
- **Holidays, downtime and the two-week rule in carousing.** With Shadowdark Enhancer, a holiday falling today in the party's settlement shows on the carousing window and applies its event-roll bonus, benefit bonus or advantage, extra benefit or mishap and chance rolls, and the GM answers its garb questions for each character. Carousing won't start while an Enhancer downtime session is open. Rolling for a character who caroused less than 14 real days ago, according to the carousing log, asks the GM first but can go ahead. ([#151](https://github.com/DimitroffVodka/shadowdark-extras/issues/151))
- **Stat damage in the Effects library.** *STR damage* through *CHA damage* each take 1 point off an ability until healed. Drop one on a character, or into a weapon's on-hit effects or an NPC Feature or Special Attack Activity, which now accept Effects library entries and put them on the target as they are. Spell slots, NPC Spells included, still take Effect items only. With Shadowdark Enhancer installed they are its tracked stat damage, so whatever heals Enhancer's stat damage heals them; the camping rest does so with [#149](https://github.com/DimitroffVodka/shadowdark-extras/issues/149). A player can only apply an effect from an attacker they own. ([#148](https://github.com/DimitroffVodka/shadowdark-extras/issues/148))

### Changed

- **Canyon, salt flat, lava and jungle hexes paint from their own art folders, and retired art leaves the palette.** A colored hexcrawl build draws canyons from `assets/Hexes/Canyons`, salt flats from `Salt Flats`, lava from `Lava Fields` and jungle from `Jungle`, and ordinary desert never paints a salt flat. Solo Hex Mode draws jungle from the Jungle folder too. The weak `Hex - Jungle (dark)` recolour stays out of both random draws and is available only as hand-picked art. Tiles parked in `assets/Hexes/Archive` no longer appear in the tile palette or in any random draw. Each falls back to its old art while a cached catalogue predates the folder.
- **Where the Shadowdark Enhancer has the same feature, the Enhancer wins and this module stands down.** Nothing has to be switched off by hand. Hard-coded, with no setting and no version check; with the Enhancer absent or inactive nothing changes. **Carousing** is off while the Enhancer is active (the Enhancer's native Carousing runs instead). **Hex fog** draws, reveals and writes nothing on a scene where `game.shadowdarkEnhancer.owns("hex.fog", scene)` is true, and `isFogEnabled` reads false there. The **hex hover card and double-click editor** do nothing on a scene where `owns("hex.tooltip", scene)` is true; the right-click Generate menu is unchanged. **Map Coordinates** stays off on a scene the Enhancer has numbered while that user's Enhancer "Show hex coordinates" is on, so there is never a second set of labels; with that switch off it is untouched, including the Zine axes from the Enhancer's numbers. Closes #204.
- **Party sheets use Foundry's V2 application framework.** The existing party actors and sheet selection stay the same, with native tabs, form editing and drag/drop. Members, shared inventory, travel, quests, camping, token placement and lighting retain their controls. Changing the Party requires ownership of the Party actor; owning a member alone does not enable travel edits, drops or weather changes, including through the GM relay. The party name, inline tab icons and multi-line action tiles keep their V1 alignment without V2's fixed-height clipping. Party header tools such as Medkit and Notes now use the **⋯** menu. ([#199](https://github.com/DimitroffVodka/shadowdark-extras/issues/199))
- **Mysterious Casting shows the GM the whole card.** With the mask on, players still see only the mysterious-casting text, but the GM now sees the real card in chat: the roll, success or failure, damage and effects. Before, the GM got the same masked card as the players and had to remember the target number and effects. The damage card, and the damage total shown when that card is hidden from players, are never added to a masked card on a player's screen.
- **Effect durations end the way Foundry ends them.** Timed effects now use Foundry v14's own duration and expiry. In combat an effect ends at the start of the turn it should, and outside combat it ends by world time, instead of by the module's own count. Damage over time still ticks once per turn, with no extra tick when the effect expires. The minimum Foundry version is now 14.361. ([#140](https://github.com/DimitroffVodka/shadowdark-extras/issues/140))
- **The Colored tab filters by tag instead of by folder.** Pick one or more tags, such as *hills* and *lush*, to narrow the tiles, and use the wildcard button to select every matching tile, so painting picks among them.
- **Hex tiles fit the scene's grid.** Built-in and colored hex tiles now scale to the scene's grid size instead of assuming a 256 px grid, so a map formatted at another size no longer gets tiles that are too large or too small.

### Fixed

- **Pin Style Editor animation options can be translated.** The hover, ping and bring animation selects looked up their option names (None, Scale, Pulse, Shake, Brightness, Color Cycle, Ripple and Flash) by their English text, so no language file could translate them. They now read from `SDX.pinStyleEditor.animation*` keys; the English wording is unchanged. ([#213](https://github.com/DimitroffVodka/shadowdark-extras/pull/213))
- **Party sheet level, ability and item tooltips.** The level stat and the six ability chips on the party sheet showed a raw translation key as their tooltip; they now read "Level" and "Strength" through "Charisma". The item picture in the shared inventory and treasure lists had the same fault and now reads "Post item to chat". ([#211](https://github.com/DimitroffVodka/shadowdark-extras/pull/211))
- **The Carousing window opens when the saved session lacks keys.** A session stored without its `confirmations` (a player modifier written before any full session was saved leaves one) threw `session.confirmations is undefined` while the tray opened the Carousing overlay. The session now fills in every key it lacks, keeping the ones it has.
- **The SDX Roller's end-of-roll chat recap no longer logs a deprecation warning.** It called the global `renderTemplate`, which Foundry 14 warns about and removes in Foundry 15. It now calls `foundry.applications.handlebars.renderTemplate` like the rest of the module. The recap card is unchanged.
- **NPC Attacks roll on Shadowdark Enhancer's mounts and warband units.** With Extras active, an NPC Attack on an Enhancer mount or warband unit logged "invalid attack ID" and posted no card, from the sheet, the token toolbar and macros alike, because Extras picked what to hand the system by the actor's type name and these sub-types are not named NPC. It now asks whether the actor uses the NPC model, so they roll and post like any NPC. The token toolbar also lists their NPC Attacks. Plain NPCs and player characters are unchanged. ([#184](https://github.com/DimitroffVodka/shadowdark-extras/issues/184))
- **Reward Coins to Party is readable.** The dialog's warning and member-count lines used fixed near-black text, about 1.1:1 and 1.3:1 against the dark theme's window. They now take the theme's own text colours (about 14:1 and 13:1 on dark, still 7.6:1 or better on the light parchment). ([#190](https://github.com/DimitroffVodka/shadowdark-extras/issues/190))
- **The TMFX filter editor no longer throws when a token's filters are removed** on Foundry 14, which hands the removal to update hooks as a ForcedDeletion. The last three legacy `-=` deletions use a ForcedDeletion too, so they log no deprecation warning: a container sync, resetting an animation to inherited, and a Medkit Scroll or Wand enhancement sync. ([#181](https://github.com/DimitroffVodka/shadowdark-extras/issues/181))
- **Large hex maps no longer hitch on zoom-out or on a reveal.** PIXI unloads a texture it has not drawn for 3,600 frames, and culled off-screen hexes count as undrawn, so every zoom-out re-uploaded the map's art in one frame: 242 images and a 400 ms freeze on Western Reaches. On hex scenes the map's textures now stay on the graphics card, uploaded four a frame after the scene loads. Cell coordinate labels draw from one glyph atlas instead of a canvas and texture each (about 1 GB of them at resolution 4), build in tens of milliseconds instead of seconds, look the same at play zoom, and are not drawn below eight screen pixels. Hex Fog keeps its cells in row batches and redraws only the rows whose cells changed, so a reveal takes about 2 ms instead of 22, and cached vision refreshes only when the mask changes. Reveal rules, discovery and GM paint are unchanged. ([#178](https://github.com/DimitroffVodka/shadowdark-extras/issues/178))
- **Aura and template turns follow Chaos initiative.** Turn-start and turn-end effects now use Foundry's active-GM turn events, so a Chaos reroll triggers the new top combatant rather than the old one. Editing initiative or adding/removing combatants without advancing the round or turn does not apply extra effects. Skipped turns remain ignored; round expiry and movement triggers are unchanged. An aura's expiry guard uses the event's round, allowing the previous round's final turn-end tick while expiry deletion is pending. ([#174](https://github.com/DimitroffVodka/shadowdark-extras/issues/174))
- **Hex Fog reveals show while a token stays selected.** Redrawing the hex vision mask now refreshes Foundry's cached vision on every client, so a party's one-hex move no longer leaves newly revealed hexes black for players or a GM with a selected token. Scenes without token vision keep their existing fog drawing. ([#176](https://github.com/DimitroffVodka/shadowdark-extras/issues/176))
- **Party sheet and Effects names.** The party sheet's slots gear icon showed a raw translation key as its tooltip; it now reads "Set max slots". The Silenced and Glassbones effects had no English name in the effect list. ([#169](https://github.com/DimitroffVodka/shadowdark-extras/issues/169))
- **A deleted hex scene takes its hex records with it.** Deleting a hexcrawl scene, by hand or through an overwrite build, used to leave that scene's per-hex records in the shared hex data journal for good; one world held 4,736 of them. They are now removed with the scene. ([#168](https://github.com/DimitroffVodka/shadowdark-extras/issues/168))
- **Roads and rivers stay behind vision and Hex Fog.** Players no longer see paths across unexplored parts of a map. Legacy road and river lines follow the same rule, and Bake Map Background includes them alongside newer networks so the baked map keeps its routes. ([#162](https://github.com/DimitroffVodka/shadowdark-extras/issues/162))
- **Hex Fog follows the travelled path on Foundry v14.** Multi-hex movement now reads Foundry's movement origin and passed waypoints rather than mistaking the updated token position for its old one. Only the active GM persists reveals and entry-table rolls, using the token's own scene even while viewing another scene. Mixed terrain-data fallback rings clear fog without automatically revealing keyed information.
- **The Hex Editor keeps river, path, coast and settlement features.** Saving a hex turned any feature type the editor did not list, such as the river, path and coast Shadowdark Enhancer sends, into "Dungeon", which players then saw on the map. The editor now keeps the type as it is. ([#157](https://github.com/DimitroffVodka/shadowdark-extras/issues/157))
- **Hex highlights and zone colours show again on Foundry v14.** The hover highlight and the Alt show-all-zones overlay called a grid method v14 no longer provides, so every highlight silently drew nothing, on every scene.
- **Zine axis headings follow a landscape published layout.** On a layout with `landscape: true`, which the Hexer importer produces for pointy-top maps, the top and left headings printed the same number over every column and beside every row (`000` across the top, `00` down the side) while the cell labels were right. A landscape layout is transposed, so the top axis now counts the published rows and the left axis the published columns, mirrored by the flips and blank beside the row above a `topRows` print. Portrait layouts print exactly what they did. ([#212](https://github.com/DimitroffVodka/shadowdark-extras/issues/212))

## [6.15.0] — 2026-09-15 — Lit lights change hands properly, Torch Sprite fixes, sprite windows fit the screen

### Fixed

- **Giving someone a lit light now gives them the light.** *Transfer to Player* moved a lit torch or lantern into the other character's inventory but left the light itself behind. The giver kept a light they could not put out, the receiver's item showed as lit but cast nothing, and the torch sprite stayed on the giver. Now the light, its sprite and the light tracker entry all move with the item. The receiver's own light goes out, since a character carries one, and the item keeps its remaining burn time. Giving away part of a lit stack sends unlit ones. ([#138](https://github.com/DimitroffVodka/shadowdark-extras/issues/138))
- **A lit light picked up off the scene shows its torch sprite again.** The character got the light back but no sprite.
- **The Torch Sprite dialog keeps the flame on the torch.** Moving or resizing the prop left the flame where it was; now the flame moves and scales with it. If the flame is near the edge of its own range, the prop slider stops where the flame would have to go past its limit. A torch whose prop was already moved keeps its old flame position until you touch a flame slider or press *Reset*.
- **Sprite settings windows fit on smaller screens.** The Equipped Sprite and Torch Sprite windows now scroll and can be resized, and *Save* and *Cancel* stay visible even with the weapon image browser open. ([#137](https://github.com/DimitroffVodka/shadowdark-extras/issues/137))
- **Momentum no longer explodes a die twice.** With world-wide Momentum on, a formula whose first die had a calculated face, like `1d(6+2) + 1d6`, skipped the first die and exploded the second one twice, which inflated damage. ([#134](https://github.com/DimitroffVodka/shadowdark-extras/issues/134))
- **Ctrl in the Dungeons tab reaches Int. Walls.** Ctrl now cycles through Rooms, Doors and Int. Walls, as the tab's hint says. Before, it only switched between Rooms and Doors, and holding it down spun through the modes.

## [6.14.0] — 2026-09-14 — Journal Pins hover leak fix, dungeon reskin and floor tools, per-item Torch Sprites, usable gear

### Fixed

- **Journal Pins no longer slow the canvas down the more pins you hover.** Moving the mouse off a pin attached an invisible colour filter to it that was never removed, so every pin hovered during a session kept costing render time until a reload. Pins now shed that filter as soon as their hover animation settles, and the *flash* ping does the same. Reported on Discord by Panicked Spathi.

### Added

- **Dungeon reskin and floor tools.** The Dungeons tab can reskin an existing map with SDX assets: floors are traced from the scene's walls (one polygon per room, edge-exact at any angle, doors decide what counts as a room), with *Show Wall Gaps* marking every loose wall end so a failed trace can be repaired. *Paint Floor* is a bucket that retextures one room per click; *Erase Floor* is a bucket on click and a freehand brush on drag, both bounded by the walls. Undo and collapsible tile sections round out the tab. Still being refined — feedback welcome.
- **Per-item Torch Sprites.** Light-source items get a sheet button and dialog to set the prop image, prop scale and offsets, and flame scale, offsets and rotation, with a live preview box showing the token, prop and the actual looping flame. Stored per item, so torches and lanterns can look different.
- **Usable gear.** Basic items can be given an activation: a use control on the inventory row, an optional charge count, and a chat card shaped like a potion's, so the Activity tab's damage, effects, summoning, item-give and macros all work on a ring or a wand without a roll and without the item being consumed.
- **Momentum now reaches every damage die.** The Weapon **Bonuses** tab has a new *Exploding damage dice (Momentum)* toggle for custom exploding weapons even when the world setting is off. It covers base damage, configured bonuses, and critical extra dice independently of *Enable Weapon Bonuses*. With world-wide Momentum enabled, SDX fills in the later dice terms missed by stock Shadowdark 4.0.6 and automatically stands down when the system provides the complete transform itself. ([#134](https://github.com/DimitroffVodka/shadowdark-extras/issues/134))

## [6.13.0] — 2026-08-29 — Item-level FX editing, dependable sprite previews, and natural animation timing

### Added

- **Weapon and Spell sheets now open their own Attack FX editor directly.** Each button is tied to the exact item whose sheet opened it, so several Weapon or Spell sheets can remain open without one editor changing another item. The editor preserves master-preset inheritance, shows the installed JB2A colour variants, and offers optional Sequencer tint, contrast, and saturation controls without requiring Automated Animations. Native JB2A colours remain the default.
- **Equipped Sprites now have explicit inherited, custom, and disabled states.** Opening the editor shows the effective master values instead of an empty form, editing an inherited setup creates an item override, and *Use Master Preset* removes that override and resumes inheritance. Turning a custom sprite off keeps its image and transform/filter settings so turning it back on restores the same setup.

### Changed

- **Bundled Spell, Weapon, and NPC Attack FX now use each animation's natural media length.** `0` means Auto; a positive duration remains an explicit override. A selective, versioned migration updates only entries whose file and duration still match the former bundled defaults, including Generic Melee's shipped 1000 ms value. Custom files and custom durations are left alone.
- **On-token previews now visibly honour Anchor → Caster or Target.** Target uses a targeted or second controlled token when one exists and safely falls back to the caster rather than empty canvas. Projectile and cone effects continue to use their fixed caster-to-target geometry instead of presenting Anchor as though it changed their path.
- **Weapon Animation is now labelled Equipped Sprite** wherever the persistent token attachment is configured, keeping it distinct from transient Attack FX.
- **Equipped Sprites render above scene lighting.** They now retain the same colour, contrast, transparency, and line detail shown by the editor instead of being washed out by the active scene ambience.

### Fixed

- **Unsaved Equipped Sprite previews are responsive, local, and cleanup-safe.** Changes are debounced at 75 ms and use a client-local temporary Sequencer effect rather than replacing the canonical persistent sprite. Save, Cancel, *Use Master Preset*, and the title-bar close button remove the temporary preview, restore the saved scene effect, and do not persist discarded form changes.
- **CSS-style Equipped Sprite colour controls now translate correctly to Sequencer/PIXI.** In particular, the editor's neutral contrast value of `1` maps to Sequencer's neutral value of `0`, so saved scene sprites match the preview instead of appearing cyan-white or over-contrasted.
- **Repeated item-sheet rendering no longer risks stacked visual-control handlers.** Attack FX, Spell FX, and Equipped Sprite bindings are UUID-scoped and idempotent, while disabled features remain absent from the sheet.
- **Attack and Spell FX dialogs now localize their Close button** in English and Brazilian Portuguese.

## [6.12.2] — 2026-08-29 — Empty shipped-asset scans self-heal

### Fixed

- **An empty shipped-asset scan no longer stays empty until the next release.** A successful scan that found no files was cached as authoritative, so a partially installed module could leave the hex painter with no tiles and no reason to scan again. The dungeon path was broader: it turns a failed folder browse into an empty array before writing the combined catalogue, so one unavailable floor, wall, door, or background folder could make that partial result sticky too. Empty flat catalogues and dungeon catalogues missing any shipped category are no longer persisted; the next load retries the real folders.

## [6.12.1] — 2026-08-29 — Shipped-asset catalogues are invalidated by the release that changes them

### Fixed

- **Generating a hex map no longer fails with `Invalid Asset ... .png` for every hex.** The hex painter caches its catalogue of the tiles this module ships so that opening it does not re-walk some two hundred files on every boot, but that catalogue was stored in the browser with no version stamp and no expiry — once written it was returned forever and the folders were never scanned again. When the shipped art was converted from PNG to WebP, any browser that had opened the painter before the conversion kept a catalogue of `.png` paths whose files no longer existed, so the generator built tiles from dead paths and Foundry rejected each one. The giveaway was that Foundry's own file browser, which reads the real filesystem, showed the same tiles as `.webp`. Catalogues are now stamped with the module version, so a stale one is discarded and rescanned instead of trusted; the existing broken entry is repaired in place the first time the painter loads. Reinstalling the module could not fix this, because the stale catalogue lived in the browser rather than in the module's files or the world. The world-side half of the conversion was already handled by the existing WebP path migration, which rewrites stored paths in scenes, settings, and flags but never looked at the browser's cache.
- **The dungeon painter's tile catalogue is now invalidated by a release too.** It cached the same way and had been repaired once by hand, with a version number written into the source that someone had to remember to increment. Nothing forced that, so the next change to the shipped dungeon art would have brought the same dead-path breakage back. It now carries the module version, like the hex catalogues.

## [6.12.0] — 2026-08-18 — Grouped placeable-note tray, player summon & initiative permissions, the summon lifecycle, and a Foundry 14 baseline

### Added

- **Placeable Notes now have a grouped tray view.** Notes are collected into fixed Tokens, Actors, Tiles, Drawings, Walls, Lights, Sounds, and Regions groups with viewer-safe counts and natural sorting. Token and Actor notes remain separate exact sources, and group/row expansion state lasts for the tray session. Drawing/Region labels use native text or names before coordinate fallbacks, and lifetime-owned transient/rebuild sources remain excluded.
- **A summon spell can now ask which creature to conjure.** Listing several creatures on a summon spell has always summoned all of them, which is right for a spell that calls a pack — but not for one written as a choice. Shadowdark's Undeath reads "it rises as a zombie or skeleton", and "you can only create one undead creature with this spell at a time"; configured with both, it summoned both. A new option on the summoning panel, *When several are listed → Ask which one*, prompts the caster and summons only what they pick. The default is unchanged, so spells that mean to summon a group still do. Cancelling the prompt summons nothing, rather than falling back to summoning everything.
- **Summoned creatures join the encounter on their summoner's initiative.** "The creature acts on your turn" is the usual shape for a summon, but the tokens simply appeared on the canvas and the GM had to add them to the tracker by hand, guessing where in the round they belonged. They are now added as combatants sharing the caster's initiative value — not a fresh roll, which would scatter them across the round. Re-casting will not produce a duplicate that acts twice, and a caster who is not in the encounter adds nothing, since there is no initiative to share. Controlled by *Join combat on caster's initiative*, on by default; uncheck it for summons that should roll their own.
- **Summon durations now run outside combat.** A duration written in rounds only means something while rounds are being counted, so a creature summoned outside an encounter was never tracked and stayed forever — and one summoned during a fight that then ended kept waiting on a round counter that would never advance again. Durations now fall back to world time when no encounter is running, at your world's own seconds-per-round, and ending a combat re-bases whatever rounds were still owed onto world time. A spell with two rounds left keeps two rounds' worth of time instead of becoming permanent.

### Changed

- **Foundry VTT 14 is now the minimum supported version.**
- **Add Pin and Pin List moved into the Pins tab.** The two redundant launchers on the tray handle are gone; Add Pin now lives in the Pins toolbar and Pins remains reachable through its own tab. Persisted feature IDs are unchanged, so nothing you had configured is affected.
- **The tray's Scenes tab is now labelled ToM.** A label-only rename — every persisted key, view mode, action, CSS class, and setting name is untouched.

### Fixed

- **Journal Pins: access, opening, and privacy now agree with each other.** Players could not open journals they owned from a canvas pin, pins converted from notes were exposed to players by default, the sidebar's double-click opened the wrong entry, and GM-only status overlays (the eye, slash, red tint, and forced dashed ring) leaked pin state into the player view. Opening now routes through one centralized access policy that resolves the exact permitted entry and page; converted pins default to GM-only; the status overlays are removed while configured rings and their enforcement stay; and pin lists sort naturally, so `Room 2` precedes `Room 10` in both list paths.
- **The PinStyleEditor's controls now match what they render.** An audit of all 69 unique option names across the editor's 70 rendered controls found several places where the live preview and the actual pin renderer disagreed; those divergences are fixed so the preview is trustworthy. The editor can also be resized vertically again — local `80vh`/`70vh` caps were overriding the window's own sizing, and oversized requests remain clamped to the viewport with content scrolling.
- **Dungeon tiles no longer persist from a previous generation.** The painter's tile cache survived across generations, so a regenerated dungeon could reuse tiles from the map before it.
- **Curved Walls now shows its selected state.** The option rendered identically whether or not it was active.
- **A weapon bonus "vs Undead" never applied.** Shadowdark 4.x stores `PlayerSD.ancestry` as a document UUID, but the requirement check read `.name` off it, so every ancestry comparison ran against an empty string and silently failed — and the field's placeholder ("e.g., Undead, Humanoid") steered people straight into the dead path. Ancestry now resolves from all three stored shapes: a 4.x UUID, a bare name, or a pre-4.x object. NPCs still resolve to empty, which is correct — they have no ancestry — and the placeholder now reads "e.g., Dwarf, Elf, Human" with the reference panel noting the requirement applies to players only. The separate creature-type requirement is relabelled "Target Creature Type" and takes a dropdown of the configured types instead of free text that had to match exactly; its persisted key is unchanged.
- **Versatile handedness and equipped indicators were invisible on the enhanced tabs.** The inventory and spells tabs painted every icon in the row white with `!important`, which outranked the inline colour the system uses to signal state — so the handedness fist and the equipped shield looked identical in both states, even though switching to two-handed did correctly change the damage die. Icons that declare no colour still inherit white; tinted ones keep their tint, re-pointed to the accent colour already used elsewhere on these tabs so they read against the dark background.
- **Placeable-note actions and lifecycle updates are now exact and resilient.** Edit, rename, sharing, delete, and pan actions target the exact source document, enforce GM and active-scene checks, and refresh safely across document lifecycle changes and overlapping asynchronous renders. A failed note enrichment no longer removes sibling rows or exposes rejection details. Drawing and Region lifecycle updates now apply label-aware differential refreshes while preserving live-center pan and explicit player sharing.
- **The system's apply-damage buttons stayed live after SDX had already applied the damage.** Shadowdark's roll card carries its own pair of apply-damage buttons, and SDX injects its damage card into that same chat message — so once SDX applied the damage, whether automatically or from its own APPLY DAMAGE button, those buttons still read as unused and clicking one applied the same damage a second time. The system does not fade a button on click: `ChatMessageSD` sets `flags.shadowdark.damageApplied` and re-adds the faded state from that flag on every later render, so the only way to reproduce the fade is to write the flag the system reads. SDX now sets it alongside its own applied flag, which also hands the double-apply guard back to the system — a stray click raises its reapply confirmation instead of silently landing damage twice. Verified live on Foundry 14.365 / Shadowdark 4.0.6, for both GM- and player-authored attacks.
- **Players saw no weapon art, and lost the animation controls with it.** The weapon-animation picker discovered its art by walking the assets folder with `FilePicker.browse`, which needs the `FILES_BROWSE` permission — not granted to the Player role by default. Every browse was rejected, the scan came back empty, and the dialog reported "No weapon images found in assets/Weapons folder": a statement about the folder for what was really a permission failure. The folder was never the problem. Worse, the offset, scale, rotation and animation-effect controls sit inside the same conditional, so a player lost the entire General tab, not just the image list. The bundled art now ships as a generated manifest and is read as a static file, which needs no permission — the same 786 images, and the full control panel, are available to every role. Art from Forgotten Adventures Nexus is another module's and still requires browsing, so it remains GM-only in practice.
- **Chat messages from a deleted player crashed the damage card on every render.** `ChatMessage#author` resolves the stored author id against the user list and comes back null once that user no longer exists — routine in a long-running game, where removing a player leaves their messages behind. The damage-card pipeline read `.id` off it directly and threw, repeatedly, for every affected message. Five separate authorship checks had the same unguarded read; the first one crashed early enough to hide the other four. The error also never reached the module's own log, because the hook wrapped an async call in a synchronous `try`/`catch`, which cannot observe a rejected promise — the identical hazard was already documented and fixed for the neighbouring weapon-bonus call. An author that cannot be resolved is simply not the current user, so those checks now answer "no" instead of throwing, and the rejection is handled on the promise.
- **Casting a summon spell did nothing at all.** No creature, no card, no error — the spell simply had no effect, however carefully it was configured. The summoning panel stores its creature list as JSON text, but every consumer checked that list with a test that only recognised an array or an object, so the text form read as "no creatures configured" and the whole summoning step was skipped. The code behind that check already understood the text form; the check in front of it just never let anything reach it. The list is now read in one place that accepts every shape it has been stored in, and the same broken check appeared in the NPC-feature summoning paths, which were affected identically.
- **A summon spell's duration disagreed with itself.** Two mechanisms independently decided when a summon ends, and derived different answers from the same spell: for an encounter created but not yet begun they were a full round apart, and outside combat one of them pinned the expiry to a round number unrelated to when the spell was cast, so the creature vanished partway through whatever fight happened to start next. Both now share one rule for when a duration ends and one way of counting what is left, and the focus tracker shows remaining time in whichever unit applies rather than always in rounds.
- **Players could not summon creatures or roll their own initiative.** Both require a document write a player lacks permission for: portal-lib updates the summoned world actor while creating its token, and rolling initiative updates the combatant inside the Combat document, which players don't own. Summoning now grants the caster temporary ownership of the summoned actor before the spawn and revokes it again if the placement is cancelled or the spawn fails, and the initiative die on the enhanced header routes through the GM. Verified live on Foundry 14.366 / Shadowdark 4.0.6.
- **A cancelled summon left the player permanently owning creatures they never conjured.** The ownership grant made to let portal-lib create the token was never undone when the caster pressed Escape, so a shared world creature kept a player's OWNER entry — visible in their actor list and enough to control every other player's live tokens of that creature. Ownership granted for a spawn is now revoked when the placement is cancelled or the spawn throws, and it targets the player actually casting rather than whoever the character is assigned to.

### Security

- **Document-supplied text is now escaped everywhere it reaches HTML.** A name a player controls — an item, a spell, an effect, a token, an actor — was interpolated raw into markup on chat cards, item sheets, character sheets, Theater of the Mind, canvas tools, and app windows. A spell renamed to `x" onerror="alert(1)` closed the `src` attribute and left a live event handler that ran in the GM's browser the moment the card rendered. The sweep covers duration-spell and aura chat cards, damage cards and their roll-breakdown tooltips, the spell/potion/scroll/wand sheet enhancements, the summon-creature and item-give profile generators, hit-bonus and Mysterious Casting tooltips, identify/holy/cleansing/shapechanger displays, the character sheet's name field and header backgrounds, ToM condition names and overlay paths, the drawing toolbar, pin-style editor, dungeon and Maphub images, and the hex, aura, rename, and carousing dialogs.

  Two findings from review are worth naming, because both were mistakes about *where* trust lives rather than missed sites. Weapon bonus formulas and labels had been excused as "GM-authored config", but they are stored as **item flags** — a player who owns the weapon controls them, and the payload executes when the GM opens that sheet. That whole category was withdrawn rather than patched: who types a value is not a trust boundary, where it is stored is. Separately, a `data-actor-name` attribute on a chat card carried a raw actor name past a scanner that only knew about `data-tooltip`.

  Several sites that hand-rolled `.replace(/"/g, "&quot;")` now use Foundry's own escaping — the hand-rolled form stays inside the attribute but is silently wrong about `&`. Round-trips are unaffected in every case: the HTML parser decodes entities before any read of `input.value` or `dataset`, so stored values and JSON blobs are unchanged. Values that are genuinely not document-backed — document ids, slugs, numerics, and module-owned label constants — are deliberately left alone and recorded as such.

### Internal

- The flag-key snapshot records a `shadowdark`-scope write for the first time: SDX writes `damageApplied` into the system's own flag namespace so the system's chat card renders as applied. The write goes through two `setFlag` calls rather than one flattened `update()`, because the flag-scan gate matches on `setFlag`/`getFlag` call sites and a flattened update would be invisible to it — a second re-render in exchange for keeping the persistence channel auditable.

## [6.11.0] — 2026-08-10 — Feature Manager, real feature ownership, party tokens, and a chat-card escaping fix

First minor bump of the 6.x line. Every previous 6.10.x release was a patch,
but this one adds a settings UI, changes what "disabled" means for every
feature in the module, and introduces party tokens.

### Added

- **Feature Manager.** A settings panel that turns every feature in the module on or off individually. Features are presented as grouped choices with preview art rather than one flat list of eighty-odd switches, with the flat view still available under advanced controls.

- **Disabling a feature now genuinely disables it.** Previously a disabled feature could still register hooks, open sockets, publish API surface, and ship assets — it was hidden, not off. Ownership gates now run at startup, in the UI layer, on socket registration, and over feature-owned assets and registrations, so a disabled feature costs nothing at runtime.

- **Party tokens.** Create a party token from the current selection and recall it later, with the roster carried on the token.

- **Journal Pins: composable icon pin styles**, plus a default Highlight hover (orange tint and border) that preserves converted-note sizing.

- **Theater of the Mind: arena grid, inline overlays, and stacked multi-select**, with a demo scene and showcase.

- **A reviewable cleanup tool for stale torch Sequencer records** left behind under foreign names. (Issue #106)

### Fixed

- **Image and name interpolations are escaped in chat cards and sheets.** Unescaped interpolation of actor and item names into card markup allowed markup injection through a crafted name. The same class was fixed in carousing chat portraits and effect image/name markup.

- **Marching mode works again on Foundry v14.** Sidebar injection had broken against the v14 DOM and the tray rail indicator was dead; `createCombat` is now scene-scoped without requiring an active combat. (Issue #104)

- **Weapon and torch animations stop when you turn them off.** An explicit disable is now terminal instead of falling through to the master list, null resolution terminates a live effect, and the master list is reachable again. Effect names no longer encode token identity in a structurally ambiguous way, the restore chain is serialized and self-heals on failure, and `resolveWeaponSprite` accepts Armor so shield sprites mirror correctly. (Issues #105, #110, #111)

- **Duplicate sway effects no longer accumulate.**

- **The tray no longer offers players NPC sheets they cannot open.**

- **Journal pin rebuilds no longer destroy the live sprite texture** when a stale rebuild lands.

- **The party roster falls back cleanly for actors with no art**, instead of raising an empty-src media error.

- **Unidentified magic stays hidden from players**, with gem and potion privacy preserved on the sheet.

- **Alignment spell filtering on the character sheet is repaired**, and the dungeon generator's tautological `gridSize` fallback is replaced with a scene-first chain.

### Performance

- **Hex coordinate labels are built lazily on first display** rather than eagerly for the whole grid.

### Internal

- Flag scanning resolves constant scopes and local `const` aliases through lexical scope rather than name ranges, and surfaces unresolved scope names instead of assuming them. (Issue #95)
- Three classes of `verify.sh` false positive that blocked CI were fixed — SCREAMING_SNAKE object-literal keys and destructured parameters read as unbound identifiers, and line-sensitive flag-snapshot comparison. Four false negatives found by adversarially probing those fixes were closed in turn. Two known gaps are recorded as issues #128 and #129.
- Phase 5.3 seam splits across the effect and combat modules, `getTokensForActor` lifted into one shared tested module, and an adversarial multi-model debate-review tool.
- The regression suite grew to 999 tests.

---

## [6.10.53] — 2026-08-02 — Phase 5.2 known-defect pass: nine fixes across combat, effects, items, and the character sheet

### Fixed

- **Talent advantage now reaches every roll path.** The roll-config wrapper died on every actor update, silently killing SDX talent advantage; the dialog hook now owns advantage for all roll types, including shift/alt-click (skip-prompt) rolls, with tooltips and radio state synced to the rendered dialog. (Issue #52)

- **Ammunition hit/damage bonuses work on Shadowdark 4.x attack rolls again.** The legacy monkeypatches targeted methods the 4.x flow never calls; bonuses now ride the roll config (`applyAmmoBonuses` on the `rollFromConfig` seam that sees the final selected ammunition), including on rerolls without compounding. (Issue #53)

- **The NPC item-chat icon posts a card again.** `item.displayCard` does not exist in SD 4.x (unhandled rejection, nothing posted); all eight call sites across the NPC sheet, token toolbar, shapechanger, and party inventory now use the system's own `shadowdark.chat.showItemCard` inside try/catch, so the next system change fails loudly instead of silently. (Issue #54)

- **`requireEquipped`-only effects are enforced at item creation.** The createItem requirement filter tested `sourceRequirement` only, so such effects arrived active on unequipped items; the filter now catches the flag and the deferred check disables them. (Issue #51)

- **The itemacro data migration is idempotent and re-runnable.** It ran once per world, so items imported later (compendium, drag-in, future packs) kept only the legacy `flags.itemacro` namespace forever; the sweep now runs on every ready (GM-only, writes once per item). (Issue #49)

- **Unidentified-item masking is consolidated and consistent.** Duplicated `getUnidentifiedName` copies diverged on legacy worlds — one returned the real item name; the single implementation (4.x schema, else the legacy `unidentifiedName` flag, else the label) now serves the identify spell, party sheets, containers, and the data-shaped paths. (Issue #50)

- **The ToM default scene background 404 is fixed.** The promised `assets/default-scene.jpg` now ships with the module (verified live). (Issue #57)

### Changed

- **The three vestigial ActiveEffect condition hooks were removed.** They looked for toggles inside the actor sheet that have always lived in the BODY modal — a permanent silent no-op; the modal self-updates on click and closes on its own, so the sheet has nothing to refresh. (Issue #56)

- **The unreachable weapon damage-bonus chat display was removed.** Its only caller sat behind a flag SD 4.x never sets, and it used jQuery against the v14 DOM; the damage-apply card already renders the breakdown from `weaponBonusResults` (with double-add de-duplication), so the dead path was deleted rather than converted. (Issue #55)

- **Internal:** the export-surface gate gained a reviewed-exceptions registry for deliberate export removals; the regression suite grew to 228 tests (226 node + 2 roller); nine review-gated fix branches, each with a RED-first regression test, a post-merge smoke checklist, and a closed GitHub issue.

## [6.10.52] — 2026-07-31 — Smaller downloads, restored combat automation, and internal reorganization

### Changed

- **The Phase 3 source reorganization is intentionally user-invisible.** Feature implementations now live in owned modules and `scripts/shadowdark-extras.mjs` is a 1,654-line composition root instead of a 21,861-line mixed implementation file. Hook order, settings keys, public API names, and registration totals are pinned by structural gates; this release is meant to behave like 6.10.51 apart from the fixes and asset optimization listed below.

- **The shipped image payload is about 99 MB smaller.** 1,431 raster assets were converted to WebP, reducing their archive footprint from 140.2 MB to 41.4 MB. A conservative one-time GM migration updates stored Shadowdark Extras image paths in existing world documents, settings, and unlocked world compendiums only when the replacement WebP responds successfully; 14 images for which WebP was larger remain in their original format.

### Fixed

- **SDX weapon hit and damage bonuses work in the Shadowdark 4.x roll dialog again.** The integration now resolves actors from the UUID Shadowdark actually supplies, including unlinked token actors; optional bonus controls no longer duplicate when toggled, hit bonuses reach the attack roll, and damage bonuses remain single-applied.

- **Weapon hit-bonus details render on attack chat cards again.** The result now travels with Shadowdark's roll configuration and the v14 chat renderer uses the native DOM element it receives, eliminating the silent failure and the former `undefined` result display.

- **Wand charge controls render and persist on Shadowdark 4.x item sheets again.** The controls are anchored to a field the current Wand sheet still emits, so a GM can enable uses and edit current and maximum charges without writing flags manually.

- **Player-to-GM automation sockets are registered before migrations can suspend startup.** Spell and item macros, Holy/Cleansing/Wrath weapon actions, Identify, class-ability macros, party travel mutations, and target synchronization are available as soon as the module reaches `ready`, including on worlds where an asset or item-macro migration has real work to do.

- **Target synchronization no longer clears targets and throws when socketlib elects a headless GM with no canvas.** That client now leaves its target state untouched and reports the unavailable canvas; a normal GM client continues to mirror player targets.

### Known issues

- **Nine confirmed limitations remain deliberately unfixed in this verification-only release.** Item Macro migration is one-shot for content added after it ran; two unidentified-name implementations disagree for legacy Shadowdark 3.x data; an effect configured only with `requireEquipped` can remain active until the next sheet/update check; the quick-condition effect hooks do not refresh an already-open modal; ammunition is selected and consumed but its configured hit and damage bonuses do not reach Shadowdark 4.x rolls; the NPC item chat icon calls a method removed in Shadowdark 4.x; unidentified magic items can still reveal their magic-item marker to players; alignment-based Spellbook filtering patches the Shadowdark 3.x method location and therefore does not run on Shadowdark 4.x; and ToM's empty-background fallback points at an unshipped image. Maintainer evidence and scope decisions are recorded in `docs/KNOWN-ISSUES.md`.

## [6.10.51] — 2026-07-30 — Background and NPC Attack sheets save reliably on Foundry v14

### Fixed

- **Editing a Background item no longer fails with "ItemSD must be constructed with a DataModel or Object."** Changing the Source dropdown on a Background — the usual first step when building a homebrew one — threw that error and discarded the change. The sheet handed Foundry a pending promise instead of the edited data, which Foundry 14 rejects outright where Foundry 13 had quietly ignored it. Backgrounds now save every field on the sheet, and advancement entries are no longer disturbed by an unrelated edit elsewhere on the form.

- **NPC Attack items now save fields that previously reverted without warning.** The same underlying fault affected this sheet in a quieter way: attack bonus, damage, critical thresholds, and Source appeared to accept an edit, then reverted on reopen. Only the fields with their own dedicated handlers survived. Every field on the sheet now persists, and the attack's configured ranges are left untouched by a form submission.

### Changed

- **GitHub releases now include real release notes and a direct Wiki link.** The release workflow extracts the matching version section from this changelog, fails rather than publishing an empty body when that section is missing, and appends a link to the project Wiki. The module manifest now uses that Wiki as its project URL as well.

## [6.10.50] — 2026-07-26 — Automated camping, applied carousing outcomes, and Item Piles compatibility

### Added

- **Camping is now a complete Party rest procedure rather than an informational task list.** The GM can choose participating characters, select each character's task and ability from dropdowns, or begin from the existing drag-and-drop travel assignments. A campfire can consume three pooled inactive torches or be earned by a successful Firewood check; without one, every task marked by the camping rules rolls with disadvantage. The procedure consumes pooled rations, optionally advances world time by eight hours, restores qualifying characters to maximum HP, refreshes lost spells, class abilities, limited uses, and wand spells, and removes unconscious after a successful rest. Tangible task outcomes are applied automatically: Cook raises ration-eating campers up to 2 HP above maximum, Craft creates ammunition or a torch or repairs gear, Entertain grants luck, Hunt adds 1d4 rations before meals are allocated, Keep Watch records the protected half of the rest, and Predict grants a weather re-roll. A final chat summary records supplies, recovery, checks, and benefits.

- **Party weather can use a GM-selected RollTable.** A new world setting selects any world or compendium RollTable for the Party sheet's Weather button while preserving the built-in Shadowdark weather roll as the fallback. Successful Predict tasks are offered after tomorrow's weather is revealed and can redraw either source.

- **Travel and camping checks now use the cinematic SDX Roller with activity artwork and per-character abilities.** Each configured activity can supply a banner image, and characters in the same group check can roll different allowed abilities without splitting the task into separate cards.

- **Apply carousing outcomes to character sheets, and a Carousing Log.** Original-mode outcomes were display-only — the GP cost was deducted, but "Gain 4 XP", "a luck token", and "bilked you for 5% of your total wealth" were rendered as prose and never touched the sheet. (A `applyOutcomeEffect()` helper for exactly this existed but was dead code, called from nowhere.) Each result card now carries a GM-only **Apply** button showing a preview of what it will grant; clicking it opens a confirm dialog listing the exact numbers before committing, then writes XP, luck tokens, the percentage wealth loss, and any renown delta. It is idempotent — the session records what was applied, so a second click is a no-op and the card shows an **Applied** badge instead. Narrative rewards (a priest ally, a debt owed by a noble, being barred from a tavern) have no mechanical target in Shadowdark, so they are deliberately never parsed; instead the full outcome text is appended to the character's Notes, preserving whatever was already there. Expanded mode is excluded, since it already grants its numeric XP column automatically at roll time. Alongside this, a GM-only **Carousing Log** journal records every session — each character's roll, what happened, the benefit, and exactly what was applied — created create-or-update per session so re-rolling never duplicates a page, and located by flag so renaming it does not orphan the log.

- **Carousing coin maths is now copper-precise, and cards show coins vs. total wealth.** Wealth percentages were computed and deducted in whole gp, so change was discarded twice over: `getActorTotalGp()` floored `sp/10` and `cp/100` (a purse of 9 sp + 99 cp read as **0 GP**), and the percentage was floored again. A 5% loss against 41 gp took 2 gp instead of 2 gp 5 cp. All wealth arithmetic now runs in copper and only converts for display — the deduction spends the smallest coins first and breaks a larger denomination only when the remainder demands it, so a purse is never silently normalised (in Shadowdark 100 coins is a gear slot regardless of denomination, so re-minting a purse would change encumbrance). The old hand-rolled change logic in `deductCoins`, which could leave leftover silver unspent, now routes through the same copper path. Effect summaries read as real coin ("-5% wealth (2 gp 5 cp)"). Participant cards show `41 / 162 GP` — coins carried over total wealth including gear — with the exact breakdown on hover, and the second figure only appears when the character actually has valued gear.

- **The active wealth base is now visible at a glance.** A tag beside "Cost per player" reads *Wealth base: coins only* or *Wealth base: coins + gear*, so the GM can see which basis a percentage loss will use without opening Settings.

- **New setting: Carousing Wealth Base.** Chooses what "N% of your total wealth" is measured against — coins only (`gp + sp/10 + cp/100`), or coins plus the value of carried gear so stockpiling equipment cannot dodge the penalty. The deduction always comes out of coins either way and cannot drive the purse negative. If a gear-based loss exceeds the coins available, the unpaid balance becomes an accumulating, zero-slot **Carousing Debt** item on the character sheet, with an exact coin total and a history of the outcomes that created it. Items with no cost recorded count as nothing rather than being guessed at.

### Changed

- **Hex Painter map formatting now supports maps up to 200×200 hexes.** Both sliders and the runtime clamp were raised from 50 while retaining the same exact-grid sizing formula, which was live-verified beyond the former limit.

### Fixed

- **Player camping choices now persist on GM-owned Party actors.** Task and ability dropdowns, drag/drop assignment, removal, right-click ability cycling, and Predict consumption now route through the active GM. Every request is validated against Party membership and ownership of the requesting player's character before the Party flags are changed; failures report an error instead of silently reverting.

- **Hidden Expanded Carousing outcomes no longer leak through character Notes.** The automatic note writer now honors the same independent benefit/mishap visibility settings as chat. The GM-only log still keeps the complete result, while a player-owned sheet receives only descriptions the GM chose to reveal plus the visible applied XP/Renown summary.

- **Carousing rerolls no longer carry phantom participants into later log pages.** Completing either roll mode replaces the stored result collection instead of merging it, and narrative-only Original outcomes now log as **Applied** even when no numeric summary was produced.

- **Keep Watch and Predict now ship their configured SDX Roller banner art.** Both default task image paths resolve to matching black-and-white activity banners instead of silently falling back to the generic image.

- **Different unidentified potions no longer collapse into the first potion placed in an Item Pile.** Item Piles similarity matching now includes Shadowdark's hidden identified name, so an unidentified Potion of Healing, Sleep, and Flight remain distinct stacks. Weapons and armor stored in Item Piles are also forced unequipped, and weapon glow/animation effects are suppressed on pile tokens.

- **SDX group rolls now create one recap and cannot strand an awaiting camping procedure.** Only the browser that launched a roll creates its recap, eliminating the three-card duplication seen on travel rolls. Replacing or directly closing an overlay now resolves its pending result as canceled, stale overlays cannot clear a newer roll, and the GM close action no longer calls the Foundry close lifecycle twice.

- **Expanded Carousing neither populated the log nor added outcomes to character Notes.** Only the Original roll path assigned a log ID, wrote a journal page, and appended its narrative outcome to the sheet after Apply; Expanded mode returned after saving transient results, leaving benefits and mishaps visible only in chat. Expanded rolls now create the same stable per-session log page, with dedicated Outcome, Benefits, and Mishaps columns, and append each participant's player-visible narrative result plus applied XP/renown summary to `system.notes`. Opening the log backfills the current completed session, and per-session markers make note recovery idempotent so reopening it cannot duplicate entries.

- **Reset Carousing did nothing, and journal-pin flags were never unset.** Both passed `foundry.data.operators.ForcedDeletion` — the *class* — where Foundry expects an instance, so the update wrote a meaningless value instead of deleting the flag and every reset silently no-opped. All four call sites now construct the operator. Reset clears the session and character drops as intended while leaving the GM's added-actor roster in place.

- **Expanded carousing results showed "No specific outcome recorded" with a blank roll total.** Two faults compounded. First, the result card decided which layout to draw with `{{#if this.result.xp}}` — a truthiness test on a number that is legitimately `0` on a low roll, so any 0 XP outcome fell through to the Original layout, which then looked up fields Expanded results do not have (`result.roll` rather than `result.outcomeRoll`), producing "Roll: 4 + 0 = " and the empty-outcome message. The card now branches on the actual carousing mode. Second, and the reason every roll had 0 XP: a linked RollTable whose format does not match the carousing table silently overwrote the GM's configured values. An Expanded table linked to an Original-format outcome table (rows of `description | benefit` text) parsed to 0 mishaps / 0 benefits / 0 modifier / 0 XP on every row, and that all-zero result was overlaid on top of 25 correctly configured rows on every refresh. Linked data is now only overlaid when the parse yields something usable, per section — so a mismatched link leaves the stored values intact — and the GM gets a warning naming the offending table instead of silently losing their work.

- **Carousing session edits never actually deleted anything, stranding results and resurrecting cleared state.** Foundry merges flag objects on write, so removing a key requires an explicit deletion operator — but five carousing functions mutated a local copy of the session and wrote it back, meaning every `delete` only ever changed the in-memory object. It looked correct until the next reload, when the "removed" data came back. Concretely: unconfirming a player did not persist; clearing a modifier left the old value; clearing or changing a character drop left a stale confirmation and result behind; `pruneOfflineCarousingData` pruned nothing; and removing a GM-managed participant dropped the actor from the list (arrays do replace wholesale) while orphaning its result — a result still in the session but with no participant to render it, so it could never be reviewed or applied. All five now use Foundry v14's `ForcedDeletion` operator, avoiding the deprecated `-=` update syntax. Verified against the document source rather than the in-memory copy, since `getFlag` returns a live reference that makes a failed delete look like it worked.

- **Carousing results are no longer stranded when a participant leaves the list.** A rolled result now keeps its participant alive: the participant list includes any actor with a result even if it is no longer GM-managed, and offline pruning skips players who have one. Explicitly removing a participant still deletes its result outright, so this only rescues outcomes that would otherwise become unreachable.

- **Carousing table imports ignored `|` column separators, collapsing every entry into one field.** RollTables authored outside SDX use a pipe to break a result into its columns — `30 gp | A worthy night of drinking and festivity | +0` — but the importers only understood the labeled `Cost 30 gp, Event …, Bonus +0` text the companion table-builder emits. Anything pipe-delimited fell through to the "unrecognised" path, so a Carousing Event table imported with **cost 0 and bonus 0 on every tier** and the whole line jammed into the description, and a Carousing Outcome table imported with an **empty benefit column**. Both editors (Original and Expanded) now split on `|` first, across all four sub-tables: event tiers (`[roll |] cost gp | description | bonus`), original outcomes (`[roll |] description | benefit`), expanded outcomes (`[roll |] mishaps | benefits | d100 modifier | xp`), and the d100 benefit/mishap lists (`[roll |] description`). The roll column is optional — a RollTable result's range still supplies the roll — and partial column sets degrade safely: the last remaining column is always kept as the description, so a cost-only or bonus-only row never loses its text. The labeled and plain-text formats still parse unchanged, and the paste-from-text dialogs accept pipes too, falling back to their existing whitespace parsing for lines without one.

- **Aura effects threw on every token move, wall edit, and scene change on canvas-less clients.** Aura geometry is canvas-derived end to end — token placeables and their centers, grid size, wall collision for line of sight, the visibility API — but the handlers gated on `isGM` rather than the *active* GM, so a client running with the core `noCanvas` setting (an always-on headless relay GM, for instance) ran them all and threw every time. Aura processing now stands down entirely on such a client, logging once at startup rather than registering the hooks at all; any other connected GM still processes auras, so nothing is lost and duplicate processing is avoided. Separately, the hooks and query functions now check that the canvas is actually initialised, which also covers a normal client whose canvas is not ready yet or that has no active scene.

## [6.10.49] — 2026-07-22 — Animation FX item panel, Run-as-GM caster tokens, and the native focus system

### Added

- **Animation FX item panel: sound, preview, and inherited presets.** The per-item Animation FX section on the Activity tab now matches the Animation FX master list, and shows at a glance whether an item is already covered by a preset. Adds the `hit.sound` field with an audition button — `saveAnimationFx()` previously dropped `sound` outright, so per-item sound was unreachable — plus a hover-to-play video thumbnail and a play-on-canvas button (hold shift for the miss variant). With the override off, the panel is a read-only view of the inherited master-list preset behind an **Inherited: <label>** / **No preset** / **Override active** badge; ticking the override captures the displayed values and unticking clears it. Inheritance matches by name pattern only and deliberately ignores the category `_default`, so an item covered solely by the generic fallback reads as blank rather than implying a specific preset. Nothing is written when a sheet opens, so the panel cannot go stale when a master-list preset is edited later.

- **Auto-Roll Focus on Turn.** A new world setting (Combat & Spells, off by default) rolls each active focus check automatically at the caster's turn, fast-forwarded via `skipPrompt` so no dialog appears, and gated to a single applier.

- **Medkit now scans Scrolls and Wands, not just Spells.** Scrolls and wands carry the same SDX enhancement flags as the spells they cast, but have no compendium counterpart of their own — they are physical items that *reference* a spell through `system.spellUuid` or `system.spells[].uuid` — so the Medkit never saw them and they silently kept stale enhancements. They are now scanned by resolving the referenced spell and stripping the item-name prefix to match it. Because there is nothing to overwrite them with wholesale, they compare and update only the SDX enhancement flags, while Spells continue to be replaced in full; each row reports which of the two it will do.

- **Medkit world scan: update every actor in one pass.** A GM-only **Medkit: Scan All Actors** button in module settings (and a matching `medkitScanWorld()` API) scans every actor in the world for available Medkit spell updates, lists the affected actors with per-actor counts, and applies them all on confirm — no more opening each sheet to check. Two new API entry points back it: `scanWorldForUpdates()` (read-only; returns the actors and update counts) and `applyWorldMedkitUpdates({ actorIds, notify })` (GM-gated; applies to all actors, or only the given ids). The per-actor Medkit and the world runner now share the same scan/compare/update logic, so results are identical — including the Scroll and Wand coverage above. Verified live against Foundry 14.365 / Shadowdark 4.0.6.

### Changed

- **`token` in item macros is now always a Token placeable.** `executeItemMacro` used to hand macros a Token *placeable* when the macro ran on a GM via **Run as GM**, but a `TokenDocument` when it ran locally — so the same macro saw a different type depending on where it executed. Both paths now yield the placeable, matching the spell and class-ability macro scopes. If one of your macros used document fields directly, reach them through `token.document`: note that `token.width`/`height` are pixels on a placeable but grid squares on the document, and writes are `token.document.update(...)`.

### Fixed

- **Auras and Turn Undead behaved as though combat had ended, mid-encounter.** Writing actor flags or effects makes `game.combat` transiently return null for a few hundred milliseconds, so anything reading it *after* an awaited write sees an out-of-combat world. Auras created during combat recorded an undefined start round, and Turn Undead — which re-read combat state per fleeing target while writing the caster's flag on each pass — sent every target after the first down the out-of-combat branch. Both now resolve combat state once, before the writes; it cannot meaningfully change inside a single cast. Aura effects also move to the v14 duration shape (`{value, units, expiry}` with combat anchoring in a sibling `start`), instead of relying on the legacy migration shim to translate the old `{rounds, startRound, startTime}` keys.

- **Concentration effect appeared without its icon.** Foundry v13 renamed `ActiveEffect#icon` to `#img` and v14 ignores the old key outright, so the focus concentration effect was created with no image at all.

- **Turn Undead did nothing against the stock bestiary, and errored when cast outside combat.** Five independent plumbing defects, none of them in the rules logic. Undead detection read the `creatureType` flag inline, which is unset on every core bestiary actor, so no stock undead was ever recognised — it now resolves through `getCreatureType` (flag override, then the bestiary name-map). Combat fields were dereferenced unguarded, throwing outside combat and, because the effect was built before the `try`, taking the entire results card down with it. A `rounds` duration outside combat is expired by the system the moment it is created, so the flee condition was made and instantly deleted; out of combat it now uses the equivalent real-time duration and the card says so instead of claiming rounds. The destroy branch's HP update was likewise unguarded, and now degrades to "(HP update failed)" on that one row rather than aborting the loop. A follow-up review pass also stopped the CHA save being rolled twice, switched the chat card off the dead v14 `user` field to `author`, and passed the token *document* to `getSpeaker` — a placeable yields `speaker.scene: null`, so the cards had been losing their scene reference.

- **Spell animations played a random shape on every cast.** A `hit.file` such as `jb2a.detect_magic` is a path prefix rather than a file, so Sequencer picked a random entry beneath it each time — Detect Magic covered one circle and three cones, so three casts in four drew the wrong shape. An audit against `Sequencer.Database.publicFlattenedEntries` found 23 presets pointing at prefixes, of which 11 spanned genuinely different shapes; those are now pinned to specific leaves. `necrotic_bolt` also changes from `projectile` to `onToken`, since `jb2a.toll_the_dead` has no beam or ranged variant and the projectile type was stretching a stationary burst between two tokens. Ranged 05ft–90ft paths stay as prefixes deliberately — Sequencer resolves those by distance, and pinning one would be a regression — as does purely cosmetic variation such as colour and weapon type. Note this reaches **new worlds only**: preset seeding skips keys that already exist, so an existing world keeps its stored `animationFxConfig` values.

- **The Animation FX panel was completely inert on Scroll and Wand sheets.** The identical panel rendered there, but its listeners were only ever activated from the spell-sheet path, so nothing on it responded. The field generator also interpolated item and world values raw into `value=""` attributes; they are now escaped.

- **Spells and item macros run via "Run as GM" could resolve the wrong caster token.** The socket handlers resolved the caster's token from its UUID and then discarded it; the executor re-derived a token from whatever scene the *GM* happened to be viewing (`canvas.tokens.placeables` for spells, `Actor#getActiveTokens()` for weapons and other item macros). If the GM was on a different scene than the caster, the macro silently did nothing — and the warning landed on the GM's console, so the casting player saw nothing at all. Worse, if the caster's linked actor also had a token on the GM's scene, the macro resolved *that* token and the spell went off against the wrong scene. The resolved token is now threaded through and honoured even when null, so the scene-local lookup runs only on the casting client. Affected every **Run as GM** macro, not just one spell. The class-ability scope also exposed `scene` as the GM's viewed scene rather than the caster's; it is now the caster token's scene. Unresolvable token and target UUIDs are logged on the GM instead of vanishing silently. Cross-scene *targets* still cannot be passed as placeables — Foundry only builds those for the rendered scene — so they are dropped with a warning rather than silently. A follow-up fix covers the other half of the same path: `executeItemMacro` only forwarded a token its *caller* supplied, and the weapon-macro path supplies none, so weapon macros reached the GM with no token at all — the sending client, which is the one standing on the caster's scene, now resolves and serialises it, matching what the spell and class-ability paths already did. Verified end-to-end across two live clients: the caster's own token resolves when the GM is on that scene, and a cross-scene cast returns null instead of the decoy token belonging to the GM's scene.

- **Focus spells: per-turn damage, native focus semantics, and re-entrancy.** Per-turn damage now applies only *after* a successful focus check, rather than at turn start regardless of the result. The flow uses Shadowdark 4.x's native focus (`cast: { focus: true }`) instead of the obsolete `isFocusRoll` option, so a failed focus check no longer marks the spell lost, and focus rolls are detected via `rollConfig.cast.focus` — SD 4.0.6 emits a plain "Casting Spell" flavor, so the old "Focus Check" flavor test never matched. On-cast enhancement (effect and damage application) is skipped for focus maintenance.

- **Focus duration-damage "Apply" did nothing on chat cards already on screen.** Per-message `addEventListener` bindings registered inside the `renderChatMessageHTML` hook never attach for messages present at the initial chat-log render — after a page reload, or when scrolled in from history — so those Apply buttons were dead. Replaced with a single delegated document click listener registered once in `initFocusSpellTracker()`. Same bug pattern as the focus-roll button.

- **`Scene#templates` deprecation warnings during focus and template cleanup.** Both the focus-spell cleanup and `TemplateEffectsSD`'s expiry pass read and deleted MeasuredTemplates through the v14-deprecated `Scene#templates` getter, warning on every access; `getEmbeddedCollection("MeasuredTemplate")` is not a fix, since it delegates to the same getter. The auto-created Region carries the same id and flags, so both now read via `scene.regions` and delete via the Region collection. MeasuredTemplate *creation* is intentionally still on the old path — a separate, larger migration.

- **Maphub journal generators rendered their own page source instead of running.** `replacePlaceholder()` pointed the iframe straight at the bundled page whenever a HEAD probe returned 200, but Foundry V14 serves module `.html` as `text/plain`, so the iframe displayed source text — and the 200 let the broken local path beat the external Watabou fallback. The probe's content-type is now checked; when it isn't `text/html` the page is fetched and wrapped in a same-origin Blob URL with an injected `<base href>` and the `URLSearchParams` seed shim (blob URLs carry no query string). Genuine 404s still fall back to the external URL. Blob URLs are revoked on iframe load, with a detached-iframe sweep as a backstop.

- **Maphub Cave/Glade generator opened to a blank black window.** The route-prefix refactor (`b707746`, 6.10.4x) moved the generator pages' `BASE` path constant into a classic-script IIFE, but the separate `<script type="module">` that boots each generator still referenced it — a cross-script `ReferenceError` that silently killed `lime.embed(...)` before the app could start. Each module script now computes `BASE` itself (same route-prefix-safe expression). Fixed in all five affected pages: cave, dwellings, mfcg, village, viewer — of which only Cave/Glade was reachable from the launcher (the others load their `-raw` variants or don't use `BASE`).

- **Activity tab's last row read as clipped.** The tab scrolls inside the system's `section.SD-content-body`, which has no bottom padding, so at max scroll the final field row sat flush against the sheet frame. Adds 16px of bottom padding on the injected activity section — the only rule setting padding on that element, so there is no system-layer conflict.

### Security

- **Maphub placeholder attributes from journal HTML are now validated.** Placeholder divs come from document and journal HTML, which is untrusted, and `type` drives a filesystem/route path while `extBase` becomes an iframe `src`. `type` must now be a plain slug (`^[a-z0-9][a-z0-9-]*$`), blocking path traversal into the maphub route, and `extBase` is parsed as a URL and required to be https on `watabou.github.io` or a subdomain — rejecting `javascript:`/`data:`/foreign origins that would otherwise run in the page context. Ports the validation cartomancer already carries.

## [6.10.48] — 2026-07-13 — Medkit source packs, journal-pin image rendering, and effect-apply API

### Added

- **Journal pins: "None" content type and image tint.** Image-shaped pins gain an optional multiply tint, and a new "None" content type renders a bare image with no number/icon/text overlaid on top.
- **Medkit scans multiple compendiums.** The Medkit now reconciles an actor's items against every registered source pack instead of only the bundled SDX items pack, and shows a "Source" label per row. A new module API — `registerMedkitPack(packId)`, `unregisterMedkitPack(packId)`, `getMedkitPacks()` — lets other modules (e.g. Shadowdark Enhancer) surface their own spell/item packs in the Medkit.
- **`applySpellEffect` module API.** GM-applies an effect (by UUID) to a target actor — directly when the caller owns it, or relayed through a GM for unowned NPCs — and optionally registers it to break on the bearer's next HP loss. Returns the new effect id, so an effect-spell macro is a one-liner even against tokens the caster doesn't own.
- **Compendium sidebar folder.** The four SDX compendium packs (items, actors, rollables, effects) are grouped under a single "Shadowdark Extras" folder in the Compendium sidebar via a `packFolders` manifest entry.

### Changed

- **Optional dependency: Automated Animations → psfx.** SDX no longer recommends Automated Animations — its own Sequencer-based Animation FX engine replaces it. The manifest now lists **psfx** as the optional module that supplies the sound effects for the bundled weapon and spell animation presets. Animations still play without psfx; presets that reference a psfx sound simply fire silently if it isn't installed.

### Fixed

- **Map note → journal-pin conversion renders the note's actual image.** Converting a scene's map notes to pins routed the note image through the "customIcon" path, which corrupted raster PNGs and force-recolored SVGs to a solid block. Conversions now use the "image" pin shape (loading the texture directly and carrying over the note's tint), so the pin looks like the note.

## [6.10.47] — 2026-07-13 — Native item identification, Identify flow, and carousing roll tables

Verified live against Foundry 14.364 / Shadowdark 4.0.6.

### Added

- **Carousing: linked Foundry roll tables, unified editor, and automation.** The Original and Expanded carousing editors are consolidated into one settings menu with an in-editor (and overlay-header) mode switch. Expanded tables can now link live Foundry RollTables — from the world or any compendium — for Events, Outcomes, Benefits, and Mishaps; linked tables are re-resolved at roll time, so edits to the source table take effect without re-importing. Each tab also gets a "From Foundry Table" import that parses labeled row formats (`Cost N gp, Event …, Bonus ±N` / `Mishap N, Benefit N, d100 Modifier ±N, XP N` / `Outcome …, Benefit …`), expanding dice ranges to one row per value. Rolled results now automate themselves: Benefit 01 / Mishap 100 "re-roll as the other table" entries follow the redirect automatically (bounded), and a `±N renown` in a result is applied to the character (clamped to the renown maximum, shown as a badge in chat and the overlay, and reverted exactly if the result is removed).
- **Animation FX presets now auto-seed new worlds.** The bundled preset libraries (weapons, spells, NPC attacks, equipped-weapon sprites) are merged into any world that has never been seeded, on the GM's first load — so a fresh world's master list comes up fully populated without pressing **Seed Default Presets**. Previously these settings are `scope: "world"`, so each new world started with only placeholder defaults and the libraries had to be seeded by hand. Seeding runs at most once per world (guarded by a new `animationFxSeeded` world flag) and *merges* rather than overwrites, so any preset a GM later deletes stays deleted and existing edits are never clobbered. Verified live against Foundry 14.364 / Shadowdark 4.0.6: a fresh world went from 1/1/0/0 to 29 spells / 46 weapons / 12 NPC attacks / 23 sprites on reload, and a deleted preset was not re-added on the next load.

### Fixed

- **Unidentified potions are actually masked for players.** The SDX potion sheet still wrote a legacy module flag that nothing reads on Shadowdark 4.x, so marking a potion unidentified had zero player-facing effect. The potion sheet, the Identify spell, the Party sheet, and the Trade window now all use the system's native identification (name/description swap plus Active Effect suppression). The potion sheet also hides its GM-only content from a player viewing an unidentified item — the real ("Identified") name, the real description, and the Activity and Macro tabs that reveal what the potion does — while the sheet still opens normally so players can read and use the item.
- **Players can identify items they don't own.** The Identify flow's request-the-GM socket call invoked a handler name that was never registered, and the handler's authorization only accepted item owners — exactly the users who never take the socket path. The call and handler now agree, and a non-owner sender is authorized when the target item is genuinely unidentified and the Identify spell (or scroll/wand) belongs to an actor they own.
- **Settings dialogs render usably again.** Combat Settings scrolls instead of overflowing the viewport, and the Activities editor uses a compact layout.
- **Added missing localization strings** that rendered as raw keys: the carousing table delete confirmation, the Import Benefits / Import Mishaps dialog titles, and the carousing overlay's Close tooltip.
- **Spell animations and previews no longer break when JB2A fails to register.** Every bundled spell preset references Sequencer Database keys (`jb2a.*`), which only resolve if JB2A has registered its `jb2a` namespace via its own `sequencer.ready` hook. That registration is load-order sensitive and intermittently doesn't run in a given world — leaving *every* spell preview blank in the Animation FX master list and, worse, spell animations unable to play, while weapons (raw file paths) kept working. SDX now registers JB2A's own `api.freeDatabase` itself when it detects the `jb2a` namespace missing. It listens on `sequencer.ready` but defers the check to a microtask so JB2A's own registration always runs first — the guard then no-ops in the normal case and only registers when JB2A genuinely didn't, making it immune to load-order and free of duplicate-registration warnings. Idempotent: no-op when JB2A already registered, when Sequencer/JB2A is absent, or when the Patreon pack is active. Verified live against Foundry 14.364 / Shadowdark 4.0.6: in a world where JB2A had not registered (`Sequencer.Database` held only `autoanimations`), a reload brought up `jb2a` automatically and all 29 spell presets resolved a preview; and in a healthy world where JB2A registered normally (`cos`), all 29 spell + 46 weapon previews resolved with no double-registration warning.

## [6.10.46] — 2026-07-08 — Animation FX: SDX-native Sequencer engine (Automated Animations now optional)

Verified live against Foundry 14.364 / Shadowdark 4.0.6.

### Added

- **SDX-native Animation FX engine.** A Sequencer-driven animation system built into the module — SDX now plays JB2A effects directly, so it owns both *which* animation an item uses and *when* it plays. Automated Animations is no longer required (see below); Sequencer + a JB2A pack are. Effects resolve on a successful cast/attack and cover projectiles (distance-aware beams), cones, on-token strikes, and persistent effects.
- **Animation FX master list ("Configure Animations").** A new GM settings menu (Game Settings → Configure Settings → Shadowdark Extras → Configure Animations) where you assign animations to items by name. Each preset matches many items via a regex pattern (most-specific match wins), with inline video/image thumbnails (hover to play), a preview button that plays a preset on the selected token, add/delete, per-category enable toggles, a Sequencer Database browser, and a scrollable list. Categories: Spells/Scrolls/Wands, Weapons (attack FX), NPC Attacks, and Equipped Weapon Sprites.
- **Per-item animation override.** Every spell/scroll/wand gets an "Animation FX" section on its Activity tab; when enabled it overrides the master list for that item. Resolution order is per-item override, then master pattern match, then category default.
- **Bundled weapon attack presets.** A curated set of JB2A (free) + psfx weapon animations mapped to Shadowdark weapon names (magical variants match by substring), each with its own sound.
- **Bundled spell presets from the Shadowdark corpus.** Effect archetypes (force, fire, lightning, cold, necrotic, radiant, nature, mind, buff, summon, control) whose patterns cover about 93% of the ~240 spells across the Shadowdark system, the world/Shadowdark Enhancer pack, and SDX's own spells — including Enhancer content such as First–Fifth Gate, Loki's Trickery, Odin's Wisdom, Ragnarok, Withermark, and Wheel of Flames.
- **Bundled monster attack presets.** Natural-attack animations (Bite, Claw/Rend, Slam, Fist, Pincer, Gore, Tentacle, Tail/Sting, Constrict, Rock, Fire Breath) mapped from the most common attack names across the bestiary; weapon-named NPC attacks reuse the weapon presets automatically.
- **Equipped weapon sprites.** A master-list category that pins a weapon image to the token while equipped (idle wobble/bob/float/rotate), with bundled presets using the module's own weapon art, driven by the existing Weapon Animation system which still overrides per item.
- **Ambient & Events effects.** The Torch and Level-Up animations are now editable in the manager (choose the JB2A file per torch/lantern/oil/candle/light-spell, and the level-up effect) instead of being hardcoded.
- **Sound controls.** A Sound column per attack-FX preset (blank to silence) plus a per-client Sound on/off toggle and volume slider in the manager.
- **Automated Animations is now optional.** When installed, SDX filters AA to successful rolls and suppresses it for any item its own FX engine already animates, so the two never double up; when absent, SDX's engine covers everything on its own.
- **Break-on-damage effect expiry primitive.** Effects can now be configured to end when their bearer takes damage.

### Fixed

- **Animation FX cleanup no longer throws (and no longer strands other effects).** When a Sequencer effect failed to finish initializing — its `_tickerMethods` array was never assigned, which happens silently if the canvas is torn down mid-play — ending it later threw `can't access property "forEach", this._tickerMethods is undefined`. Because Sequencer removes each effect from its manager before destroying it, that throw aborted the rest of a batch, so one half-initialized effect could strand every other effect in a wildcard sweep (e.g. "Clear FX"). All animation-FX cleanup now routes through a guard that seeds the missing array before ending, so destruction always completes.
- **Item Macros no longer re-fire for chat history.** Foundry re-renders the chat backlog on every page load, and both macro hooks (spell casts and weapon attacks) deduplicated using an expando set on the `ChatMessage` document. That expando does not survive a reload — and is also dropped whenever Foundry re-instantiates the document — so every historical cast or attack card in the backlog re-ran its Item Macro, re-applying spell effects and damage. The same gap let a macro re-fire mid-session, since `renderChatMessageHTML` fires several times per message. Deduplication is now keyed by message id in a bounded Set that survives re-instantiation, and a load-time epoch skips any message created before the client loaded. Affects shipped spells that use Item Macros (Turn Undead, Holy Weapon) and weapon-attack macros.
- **Animation FX no longer replays on reload.** The new FX hook had the same chat-history flaw as the macro hooks — every historical attack/cast card in the reloaded backlog replayed its animation and sound (heard as "random" weapon or spell sounds after a refresh). It now uses the same load-time epoch guard, so only messages created after the client loaded animate.

## [6.10.45] — 2026-06-30 — Show NPC multi-attack count on the sheet

Verified live against Foundry 14.364 / Shadowdark 4.0.6.

### Fixed

- **NPC attack count is visible again.** An NPC's attack line dropped its leading multiplier (e.g. "Claw Attack +8" instead of "3 Claw Attack +8"), so you couldn't tell a creature had multi-attack without opening its description. The module's NPC-attack display override ran the count through `enrichHTML`, which returns an empty string for non-string input — and Shadowdark 4.x now stores `attack.num` as a number. The value is now coerced to a string before enriching, so the count renders while free-form values like "1d4" attacks still work.

## [6.10.44] — 2026-06-30 — Fix sheet-decoration & dark-mode asset 404s

Verified live against Foundry 14.364 / Shadowdark 4.0.6.

### Fixed

- **Sheet decoration art no longer 404s.** Border, panel, and stat art paths were built as bare relative URLs and injected into CSS custom properties; because those variables are consumed from `styles/shadowdark-extras.css`, the browser resolved them against the stylesheet folder and produced a doubled `styles/modules/...` path that 404'd. Paths are now built with `foundry.utils.getRoute()`, which yields a root-absolute, route-prefix-aware URL that resolves correctly everywhere. Same fix applied to the Sheet Editor live-preview and preview-pane art.
- **Dark-mode whisper icon no longer depends on an uninstalled module.** The whisper indicator referenced `eye-slash-solid.svg` from the external `lights-out-theme-shadowdark` module, 404ing in worlds without it; it now uses an inline SVG data URI with no external dependency.
- **Parchment backgrounds no longer 404.** The carousing tab referenced `ui/parchment.jpg` without a leading slash (resolving under `styles/`), and a tab handle referenced a `systems/shadowdark` asset that no longer ships; both now point at the core `/ui/parchment.jpg`.

## [6.10.43] — 2026-06-28 — Pin folders + map-note converter

### Added

- **Pin folders.** The tray Pins tab can now organize pins into optional, nestable folders with drag-and-drop. Create folders, drag pins in to assign them, drag to reorder, and nest folders inside folders. Each folder has an optional color and icon (a FontAwesome class, or an image via the file picker which defaults to `assets/icons/`); the color also tints image icons. A per-pin "Remove from Folder" control (and drag-to-empty) sends a pin back to Ungrouped, and search reveals matches inside collapsed folders. GM only.
- **Scene or world folders.** Each folder can be scoped to the current scene or shared across the whole world — a globe badge marks world folders. World folder definitions appear on every scene; pins always stay with their own scene, grouped under the shared folder.
- **Convert Map Notes to Pins.** A "Notes→Pins" toolbar button converts every map note on the scene into pins, and each map note in the tray has its own "Convert to Pin" control. Converted pins keep the note's position, journal/page link, text label, and icon (path, tint, size); a dialog lets you choose a target folder and optionally delete the original notes.

### Fixed

- **Class ability description editor** now fills the sheet window instead of a fixed 150px box.

## [6.10.42] — 2026-06-27 — Notes on v14 + marching-order fixes + pin naming

Verified live against Foundry 14.364.

### Added

- **Configurable pin name source.** A new "Pin Name" dropdown in the Pin Style
  Editor lets each pin choose where its display name comes from — `auto`,
  journal/page, tooltip title, or canvas label. Auto resolves journal/page name
  → tooltip title → canvas label, never falling back to the "New Pin" /
  "Journal Pin" placeholders.
- **GM gate for the Dungeon Painter.** A new world-scope setting,
  *Allow Player Dungeon Painting* (default off), hides the Dungeons tab from
  players unless the GM opts them in. Previously any player could paint whenever
  a GM was online. The tray re-renders on every client when the toggle changes,
  so players' tabs show/hide in real time.
- **Map-marker note icons.** A new SVG icon set under
  `assets/icons/map-numbers/` matching the GM dungeon-map markers — numbers
  01–60 plus blank, legend markers (secret, barricaded, locked, in/out,
  acid/quicksand), and gray room/area label pills.

### Fixed

- **Placeable Notes work on Foundry v14.** The "add note" header button never
  appeared and notes never persisted. The button now registers on the v14
  `getHeaderControlsDocumentSheetV2` hook (Tile / Wall / Light / Sound / Token),
  and the save path reads the prose-mirror value from its real field
  (`flags.shadowdark-extras.notes`) so notes persist end-to-end.
- **Marching order no longer blocks the wrong people.** Players were blocked
  from moving even in Free Movement, and the party leader could not move in
  Marching Mode. Mode and leader changes now sync to every client, the leader's
  owner can move the leader token, and a move to x/y = 0 is no longer skipped.
- **Tooltip Title persists in the Pin Style Editor.** The field reloaded blank
  because `_prepareContext` never returned `tooltipTitle`, even though the value
  was saved. It is now returned.
- **Unlinked pins show a real name.** Pins without a journal fall back to the
  tooltip title or canvas label text instead of displaying "New Pin".
- **Map Notes label fallback.** `getMapNotesData()` looked up the linked journal
  via the wrong field (`journalId` instead of `entryId`), so a blank Text Label
  fell through to "Unnamed Note". It now falls back text → page name → journal
  name as intended.
- **Pin control icons stay on one row.** The tray's pin/map-note control row
  inherited a flex-wrap that pushed the 8th control (trash) onto a second line;
  the controls are now an explicit nowrap row that fills the width evenly.

### Internal

- **Self-verifying release pipeline.** `npm run release:check` and a rewritten
  CI workflow now fail the build on empty/missing packs, missing declared files,
  or `module.json` ↔ `package.json` version drift, and verify the archive
  contains pack data and `greensock/` before publishing — preventing the
  broken-artifact releases seen in earlier versions.

## [6.10.40] — 2026-06-20 — Map Generators overhaul + multi-level dwelling import

Verified live against Foundry 14.

### Added

- **Six map generators** in the Map Generators (Maphub) launcher, matching
  watabou.github.io — Realm, City, Village, Cave/Glade, Dungeon, and Dwelling —
  bundled locally with full Watabou credit (see README).
- **A visible "Import Scene" button** on the generator window header (no longer
  only under the ellipsis menu).
- **Dwellings import as a single v14 multi-level scene** — one scene with an
  elevation Level per floor, each carrying its own floor image as the Level
  background:
  - Named levels — Basement / Ground Floor / 1st Floor / 2nd Floor …
  - Per-level walls tracing every room, with doors at the room connections and a
    front-door entrance (open passages left as gaps).
  - The basement imported as its own level.
  - Staircases as `changeLevel` Regions wired from the generator's own
    connectivity, so each links the correct two levels — a floor with both up and
    down stairs gets both.
  - Spiral staircases: one region on the shaft with a custom **Up / Down chooser**
    that moves the token to the chosen floor, and the round tower walled off.

### Fixed

- **One Page Dungeon walls align with the imported background.** Walls and notes
  use the generator's own render transform; the image and grid are rescaled and
  cropped so cells are integer pixels anchored at the origin.
- **Cave / Glade generator** imports with aligned walls and grid.
- **Dwelling floor images are centred** — each floor is the Level's background
  (`fit: "fill"`) instead of a Tile, so Foundry fills and centres it rather than
  leaving the image stuck in a corner.

### Changed

- "One Page Dungeon Generator" renamed to **"Dungeon Generator"**.

## [6.10.39] — 2026-06-19 — Journal pin styling + zine map coordinates

### Added

- **Journal pins can fit the hex grid.** A new "Fit to hex grid" option sizes a
  pin to the active scene's grid cell so it covers the whole hex — best paired
  with the Image or Hexagon shape. Pin labels follow the fitted size.
- **Flat-top hexagon pin shape.** The shape picker now offers "Hexagon (Flat)"
  alongside the existing pointy-top "Hexagon (Point)", on both the canvas pin and
  its hover hit area.
- **Configurable tooltip text size.** Pin styles now expose title and body font
  sizes for the hover tooltip popup.
- **Zine-style map coordinates.** The coordinate overlay can render Shadowdark
  zine hex IDs (000/100/200 staggered column headers with two-digit rows) aligned
  to the printed zine maps.

### Fixed

- **Coordinate alignment on hex-column maps.** Standard lettered coordinates and
  the new zine mode now skip the cropped/partial edge column so axis headers and
  per-cell IDs line up with the printed map; per-cell row numbers account for the
  staggered hex columns.
- **Map Generators are GM-only.** The Map Generators (Maphub) launcher is now
  hidden from the tray for non-GMs and guarded on open.
- **Maphub honors the local/external map source setting** when building the
  viewer URL.

## [6.10.38] — 2026-06-13 — Imported gear and SDX Roller fixes

Verified live against Foundry 14.364 / Shadowdark 4.0.6.

### Fixed

- **Shadowdarkling-imported weapons and armor can be edited again.** Foundry v14
  can cache a loaded compendium document's frozen source data in the pack index.
  Shadowdark's gear-sheet helpers later request fuller index data, which caused
  core to throw `Cannot add property predefinedEffects, object is not
  extensible`. SDX now replaces only affected Item index entries with mutable
  clones before the armor or weapon helper runs.
- **SDX Roller controls respond again.** The ApplicationV2 migration left the
  Roll, Cancel, and participant-removal buttons without their `data-action`
  bindings. The actions are restored, and every button in the form is explicitly
  non-submitting.

### Changed

- Includes the lead developer's previously committed aura runtime update:
  native token-emanation Regions, duplicate-trigger suppression, more reliable
  enter/leave membership cleanup, tracker synchronization, and updated TokenMagic
  handling. The update loaded without console errors; its original reported
  symptom was not independently reproduced.

## [6.10.37] — 2026-06-07 — Hotfix: restore module loading

### Fixed

- **6.10.36 failed to load.** `scripts/HexcrawlBuilderSD.mjs` is imported by the
  module but was an untracked file, so it was left out of the 6.10.36 release
  package — Foundry hit a 404 on startup that aborted the whole module. The file is
  now committed and shipped. If you installed 6.10.36, update to 6.10.37 to restore
  Shadowdark Extras.

## [6.10.36] — 2026-06-07 — AOE template saves + Format Map edges + TMFX stack editor

Verified live via MCP against Foundry v14 / Shadowdark 4.x.

### Fixed

- **AOE / template attacks now trigger their configured saving throw on cast.**
  In Foundry v14 a template's effects are driven by its auto-paired Region, and the
  cast flow only played the animation — it never rolled the save against the caught
  tokens. The creation-effects pass is now a guarded, exported step invoked from the
  cast flow with the actual targets, so the save + (half) damage card appears
  reliably. (Verified live: an AOE with a Wis save DC 12 produced the Wisdom save +
  half-damage card.)
- **Format Map sizes a hex scene to exactly the chosen W×H, with whole edge hexes.**
  The old sizing added a fit-padding hex plus a 768px buffer that Foundry gridded into
  ~3–4 phantom cells per side (a 5×5 request became 9×9) and sliced the far column to
  ~¾. Sizing now lands on the last column's vertices: the reported grid equals the
  slider and the left/right edges render whole hexes. (Top/bottom keep Foundry's
  inherent half-hex offset on alternating columns.)

### Added

- **TokenMagic FX stack editor on template effects.** An "Edit TMFX Stack" button on a
  template/spell's TokenMagic Effects opens the full TMFX filter editor, letting you
  build and save stacked TMFX presets that apply to the template's region. (Verified
  live: the editor window opens with TokenMagic active.)

## [6.10.35] — 2026-06-06 — Spell/inventory enriched-link readability

Verified live against Foundry 14.363 / Shadowdark 4.0.6 via MCP.

### Fixed

- **Enriched links (`@UUID` chips and inline `[[/r …]]` rolls) are now readable
  inside expanded item descriptions on every enhanced character-sheet tab.**
  Foundry's default content-link / inline-roll style is dark text on a light-gray
  pill, which was unreadable against the enhanced tabs' dark theme. An earlier fix
  only reached the Details tab, so the Spells, Inventory, Talents, Abilities, and
  Effects tabs still showed the clashing light pill — e.g. the "Spell Effect: …"
  chips in spell descriptions and the weapon damage dice in inventory. A single
  shared rule now restyles these chips to a legible light-on-dark pill across all
  enhanced tabs (and any future one), covering both content-links and inline-rolls.
  (Verified live: spells tab 9/9 and inventory tab 19/19 enriched links restyled,
  0 console errors.)

## [6.10.34] — 2026-06-05 — NPC & spell Target Defense saves

Verified live against Foundry 14.363 / Shadowdark 4.0.6 via MCP.

### Added

- **Target Defense saves for NPC Features, NPC Special Attacks, and configured
  Spell / Scroll / Wand damage cards.** A new *Target Defense* section on the NPC
  Feature and NPC Special Attack sheets lets an attack be resisted by a target
  ability check. Each targeted token gets a **Roll [Ability]** button on the
  damage card; the check is rolled against a DC that can be a flat number or a
  formula (`12`, `@level + 10`, `@target.ac`, `@spellcastingCheck`). On success
  the target either **avoids** the attack outright or takes **half damage**,
  configurable per item. Per-target results persist on the chat message and
  auto-apply is blocked until every pending defense is resolved. (Verified live:
  casting Turn Undead at a skeleton rolled its CHA vs a resolved
  `@spellcastingCheck` DC of 8 — a forced 19 avoided the effect, a forced 0 did
  not, and a successful avoid skipped the condition.)
- **Turn Undead now scales its save with the caster.** Its Target Defense is a
  Charisma check vs `@spellcastingCheck` (the cast roll), avoided on success —
  undead that beat the caster's roll shrug off the turn.

### Fixed

- **NPC Special Attack damage & critical settings persist again.** SD 4.x strips
  the ad-hoc `system.damage` / `system.bonuses` paths from the NPC Special Attack
  item type, so those fields silently reset. Damage formula, damage bonus, and
  critical thresholds now save under `flags.shadowdark-extras.specialAttack`
  (with fallback reads from the old paths for older items).
- **NPC Special Attacks with no damage formula still render their card.** A
  configured-but-damageless special attack (e.g. condition- or defense-only) no
  longer bails before the damage card is built.
- **Target-defense rolls no longer hang on "Rolling".** Result saving is
  decoupled from the Dice So Nice animation, so the button resolves immediately
  even when 3D dice are enabled.

## [6.10.33] — 2026-06-04 — Hex flatten alignment fix

Verified live against Foundry 14.363 / Shadowdark 4.0.6 via MCP.

### Fixed

- **Flattened tiles no longer shift up-left (most visible on hex maps).**
  `createFlattenedTile` and `flattenDungeonLevel` created the baked tile with no
  texture anchor, so v14's default (0.5, 0.5) treated the top-left bake origin as
  the tile centre — rendering the flattened image offset by half its size, so only
  its bottom-right quadrant landed inside the scene. Now pinned to
  `anchorX/anchorY: 0` to match the hex tile placers. (Verified live: a flattened
  4172×4736 tile reported rendered bounds of `(-2086, -2368)` under the default
  anchor; pinning the anchor to 0 snapped it back to `(0, 0)` and the full map
  filled the scene rect.)

## [6.10.32] — 2026-06-03 — v14 alignment & unidentified-name fixes

Verified live against Foundry 14.363 / Shadowdark 4.0.6 via MCP.

### Fixed

- **Solo hex tiles align to their cell again.** Auto-placed solo-mode hex tiles
  had no texture anchor, so v14's default (0.5, 0.5) treated the computed
  top-left origin as the tile centre and rendered every tile ~half a hex
  up-left. Now pinned to `anchorX/anchorY: 0` to match the painter/generator.
  (Verified: on a real HexagonalGrid the fixed tile centre offset from the hex
  centre is 0,0 for both pointy- and flat-top; the old default was off by half
  a hex.)
- **GMs see the identified name of unidentified items in the sidebar and
  compendium again.** v14 renamed the directory DOM (`data-document-id` →
  `data-entry-id`, `.document-name` → `.entry-name`), so the GM display patch
  matched nothing there. Updated the selectors, and for compendiums the patch
  now requests `system.identification` via `getIndex({ fields })` (the default
  index omits it). Items now show **Unidentified Name (Identified Name)** for
  the GM in the actor inventory, the items sidebar tab, and open compendiums.

## [6.10.31] — 2026-06-03 — Interactive HP quick-adjust

Verified live against Foundry 14 / Shadowdark 4.0.6 (world `shadowdark-test`)
via MCP: single click, a 5-click burst (number steps down with no backward jump
and exactly one reconciling re-render), clamp at 0, overheal above max, and the
native NPC HP path were all exercised. The NPC skill-roll styling was confirmed
by computed-style inspection on a themed sheet.

### Added

- **Quick-adjust HP straight from the sheet.** Left-click the HP bar (enhanced
  player header) or the HP box (native NPC sheet) to remove 1 HP; right-click to
  add 1 HP. A tooltip shows the controls and the value can still be typed in
  directly. Healing past max is allowed; damage clamps at 0.
- **Current HP stays editable while a sheet is locked.** Only HP max is held by
  the HP lock, so table-state damage and healing can still be tracked on locked
  sheets.

### Fixed

- **Rapid HP clicks no longer lag or drop.** Clicks now apply on a leading-edge
  coalescing queue instead of a trailing 50 ms debounce, so the first click
  lands immediately and a burst no longer stalls until clicking stops.
  Optimistic paint plus a render-suppressed update keeps bursts smooth — the
  number never jumps backward to a mid-burst value — with a single reconciling
  re-render once the burst settles.
- **Skill-check request links are readable on themed NPC sheets.** DC / skill
  roll request chips (`.content-link.skill-roll-request`) now use the same dark
  chip background, readable text, and gold icon as inline rolls instead of pale
  link styling.

## [6.10.30] — 2026-06-03 — NPC sheet theme readability patch

Verified static-only. Live MCP was pointed at a Shadowfoundry install where the
new NPC theme setting was not registered yet, so the fix could not be inspected
in that runtime during this patch.

### Fixed

- **Inline rolls are readable on themed NPC sheets.** Roll chips such as `1d4`
  now use a dark chip background, readable text, and a gold dice icon instead
  of inheriting white link text on a pale roll chip.
- **NPC sheet item context menus are readable in the player theme.** Edit/delete
  context menus now use a dark menu surface with readable item text and hover
  states.

## [6.10.29] — 2026-06-03 — NPC sheet player theme styling

Verified live against Foundry 14.363 / Shadowdark 4.0.6.

### Added

- **NPC actor sheets can now use the Shadowdark Extras player-sheet theme.**
  The new **Match NPC Sheet Theme to Player Sheets** world setting applies the
  configured player-sheet frame, header, tab, content, panel, input, and control
  styling to NPC sheets while preserving the native NPC layout.
- **Floating Disk token art** is now included at
  `assets/floating_disk.Token.webp`.

### Fixed

- **Compact NPC stat headers fit the themed frame.** The AC/Level style boxes now
  hide empty header spans and use a slightly smaller compact label size so
  labels such as **Level** no longer truncate.

## [6.10.28] — 2026-06-03 — NPC sheet summon hotfix

Verified live against Foundry 14.363 / Shadowdark 4.0.6.

### Fixed

- **NPC Feature and NPC Special Attack summons now work from NPC character
  sheets.** Shadowdark's NPC sheet was calling `shadowdark.chat.showItemCard`
  directly, bypassing `Item#rollItem` and therefore bypassing SDX summon
  activity hooks. SDX now routes NPC sheet feature/special-attack clicks through
  the same roll/activity path used by the working token toolbar.

## [6.10.27] — 2026-06-02 — NPC summon toolbar and Shadowdark 4 sheet fixes

Verified live against Foundry 14.363 / Shadowdark 4.0.6.

### Fixed

- **NPC Feature and NPC Special Attack summons now work from the token toolbar.**
  Toolbar icons now use the same item activity path as the sheet, so configured
  SDX macros, effects, item-give, and summoning run instead of opening the item
  sheet.
- **Summon profile data is preserved on NPC Feature, NPC Special Attack, and
  potion sheets.** Editing count/display name no longer strips the dropped
  creature UUID/name/image from the summon row.
- **Summon profiles saved as object-shaped form data are normalized** before
  rendering or spawning, fixing cases where valid dropped actors were not shown
  or used consistently.
- **Blank summon rows now stop with a clearer warning** instead of calling
  Portal with no creatures configured.
- **Portal summon calls now use the object-form creature payload**, matching the
  working Portal API shape.
- **Shadowdark 4 item cards for NPC Feature/Special Attack summons are resolved
  from their linked item UUIDs**, so chat-card driven summon processing can find
  the correct token actor item.
- **Foundry v14 TextEditor deprecation warnings removed** from SDX AppV2 item
  sheets by using the namespaced TextEditor implementation.

## [6.10.26] — 2026-06-02 — Dungeon biomes, decor & lighting, bake/sketch upgrades, multi-level styles

Verified live against Foundry 14.363 / Shadowdark 4.0.6.

### Added

- **Biome theming for generated dungeons.** Each room is themed (crypt, library,
  temple, laboratory, barracks, prison, storage, ruins, hall…) with its own floor
  texture and scattered props. Toggle with the **Biomes** checkbox in the
  Procedural Dungeon tray.
- **Biome editor + selection.** A new editor (tray **Biomes → Edit…**) lets you
  add, override, rename, and remove biomes — picking floor/prop art with the file
  picker — and **enable/disable** which biomes a dungeon may use. Custom biomes
  persist per world.
- **Dungeon decor: wall sconces.** A **Sconces** slider places wall-mounted torch
  lights (and matching sconce art) in generated rooms — door/corner/floor aware
  and level-aware.
- **Curved/organic walls in the manual painter.** A **Curved Walls** toggle walls
  hand-painted floors with smoothed, Dyson-style walls instead of straight ones.
- **Cave / Mixed / rot.js styles now work in multi-level dungeons** (previously
  rooms-only). Each level can be an organic cave, mixed rooms+caves, or a rot.js
  maze/rogue/digger/uniform, with inter-level stairs landing correctly on any
  style.
- **Bake more layers.** The Flatten ("bake to background") tool now folds the wall
  and decor layers into the baked image too, not just floors; Unflatten restores
  them. Collision walls, doors, regions and lights stay live and interactive.

### Changed

- Generated clutter, biome props, stairs, multi-level connectors and sconces now
  share one placement map, so nothing spawns in doorways or overlaps (this also
  fixes clutter occasionally blocking doorways).

### Fixed

- **NPC attack rolls, special-attack sheet saving, and summons** restored.
- Flatten no longer hangs if the Foundry tab is backgrounded mid-bake.

## [6.10.25] — 2026-06-02 — Dungeon generation styles + targeting crash fix

Verified live against Foundry 14.363 / Shadowdark 4.0.6.

### Fixed

- **Template / AoE / healing items crashed and did nothing whenever a token was
  targeted.** `forceClearTargets` called `.catch()` on `Token#setTarget`, which
  is synchronous and returns `void` in Foundry v13/v14, throwing
  "Cannot read properties of undefined (reading 'catch')" and aborting template
  placement. This resolves the reports of healing potions doing nothing,
  fireball templates not appearing while a token was targeted, and potions not
  creating a chat message after the 4.06 update — all the same root cause.

### Added

- **New dungeon generation styles** in the Procedural Dungeon tray (Style
  selector): **Organic Cave** and **Mixed (rooms + caves)** with smoothed,
  curve-following cave walls; plus **Maze**, **Classic Rooms**, **Digger**, and
  **Uniform** powered by a vendored rot.js. The original Rooms & Corridors style
  is unchanged.
- Generated hex-dungeon room markers now use SDX journal pins (matching your
  configured pin style) instead of default Foundry notes.

## [6.10.24] — 2026-06-01 — Hex dungeon maps + SD 4.x attack/spell/ability fixes

Verified live against Foundry 14.363 / Shadowdark 4.0.6.

### Added

- **Generate Dungeon Map from a hex (room-for-room).** The Hexplorer hex
  context menu gains a "Generate Dungeon Map" action alongside the existing
  text-only "Generate Dungeon". It creates a dedicated playable scene
  (floors/walls/doors via the procedural generator), then generates the room
  descriptions, encounters, treasure and doorways **keyed to the rooms that
  were actually placed** — so journal "Room N" corresponds to map "Room N" —
  and drops a numbered map pin in each room linking to that room's journal
  page. Doorway text reflects the map's real room connections.

### Fixed

- **Token HUD weapon click did nothing ("rollAttack: Invalid weaponId or
  type").** Shadowdark 4.x changed `actor.system.rollAttack` to take a weapon
  **UUID** (resolved via `fromUuid`), but the HUD passed a bare item id. The
  attack wrapper now accepts either form and forwards the UUID, so HUD weapon
  clicks open the attack roll dialog again. This also restores the wrapper's
  target-requirement / range-check / ammunition-selection features for the
  normal sheet attack flow, which had silently stopped resolving the item.
- **Class abilities couldn't be used from the player sheet.** The SDX
  `_onUseAbility` patch still read `data-item-id` and called the removed
  actor-level `useAbility`; it now reads `data-item-uuid` and calls
  `actor.system.useAbility(uuid)` (matching the system).
- **Item → hotbar macros for spells, wands and scrolls threw on use.** The
  generated macros called nonexistent actor-level methods with bare ids; they
  now use `actor.system.castSpell(uuid)` (and the wand/scroll spell-UUID path).

## [6.10.23] — 2026-05-31 — Hex map tile alignment

Fixes for hex tiles not lining up with the Foundry hex grid. Verified live
against Foundry 14.363 / Shadowdark 4.0.6.

### Fixed

- **Procedural Generator tiles were offset by half a tile.** Generated hex
  tiles were created without an explicit texture anchor, so Foundry v14
  defaulted it to `(0.5, 0.5)` — treating the tile's `(x, y)` as its centre
  while the placement math computes a top-left origin. Every generated tile
  therefore rendered shifted by half its size (e.g. −286, −250 for colored
  tiles). Pinned the anchor to `(0, 0)` to match the painter; tiles now sit
  exactly on their grid cells. No tile resizing — the seamless art is
  untouched.

- **Painted hex tiles were shoved inward at the map's left/top edge.**
  Foundry v14's `TileDocument#prepareDerivedData` clamps tile `x/y` into
  `[0, sceneWidth/Height]`, so an edge hex (whose tile overhangs the border)
  got pushed inward, misaligning the first column / top row. Added a
  lib-wrapper that, for SDX-painted tiles only, restores the true position
  after core prep, so the visible hex stays on its grid cell and only the
  transparent overhang clips at the boundary.

## [6.10.22] — 2026-05-31 — Journal page editor data-loss fix

A patch release fixing data loss introduced by 6.10.21: editing a journal
page through the SDX editor erased the existing content. Verified live
against Foundry 14.362 / Shadowdark 4.0.6.

### Fixed

- **Editing a journal page erased all existing content on save.** The
  `<prose-mirror>` element in `journal-editor.hbs` placed the page content
  as innerHTML but set **no `value` attribute**. Foundry's
  `HTMLProseMirrorElement` treats innerHTML purely as the *enriched display*
  and reads the editable raw text from the `value` attribute / `_value`
  (see its own `create()`: `setAttribute("value", config.value ?? "")`).
  With no `value`, the editor's raw value was `""`, so `formHandler` wrote
  an empty string back to the page — wiping it — whether or not the editor
  was even opened. Fixed by setting `value="{{content}}"` (raw, HTML-escaped)
  and rendering the content as the enriched display. Verified live: save
  preserves content with the editor closed or open, and the editor loads
  existing content on activate.

## [6.10.21] — 2026-05-30 — Journal page editor crash fix

A patch release fixing a crash when editing a journal page through the SDX
editor dialog. Verified against Foundry 14.362 / Shadowdark 4.0.6.

### Fixed

- **Editing a journal page threw "A document and fieldName must be provided
  when creating an editor with collaborative editing."** The
  `<prose-mirror>` element in `journal-editor.hbs` carried
  `collaborate="false"`, but Foundry's `HTMLProseMirrorElement` enables
  collaborative editing via `this.hasAttribute("collaborate")` — a
  **presence-only** check that ignores the value. So `collaborate="false"`
  read as `true`, turning collaboration on. Because `SdxJournalPageEditor`
  is a plain ApplicationV2 form with no bound document (it saves `content`
  manually via its form handler), `ProseMirrorEditor.create` then threw on
  the missing document/fieldName. Fixed by **omitting** the attribute
  entirely — the only way to disable collaborative editing on the element.
  Verified live: the editor mounts with zero console errors.

## [6.10.20] — 2026-05-27 — Foundry v14 / Shadowdark 4.x compatibility sweep

A maintenance release fixing twelve regressions exposed by Foundry v13/v14
and Shadowdark 4.x. None of these change existing behavior beyond making
broken things work again. Verified against Foundry 14.363 / Shadowdark 4.0.6.

### Fixed

- **Enhanced-header ability checks were silent (`7abdee2`).** Clicking
  STR/DEX/CON/INT/WIS/CHA chips on the PC sheet's enhanced header did
  nothing. The handler called the legacy `actor.rollAbility(...)`, which
  SD 4.x removed in favor of `actor.system.rollStatCheck(abilityId, {skipPrompt})`.
  Swapped to the SD 4.x call, with Shift-click → `skipPrompt` and a
  legacy fallback for SD &lt;4 worlds. Initiative was unaffected because it
  routes through Foundry core `game.combat.rollInitiative`.

- **Turn Undead spell threw on cast (`71dc819`, `53d93b0`).** Two
  separate v14/SD-4.x breakages in the bundled macro:
  - `actor.rollAbility("cha", {chatMessage:false})` for the opposed CHA
    check no longer exists; its SD 4.x replacement (`rollStatCheck` →
    `rollFromConfig`) always posts a chat card, which would spam one
    card per undead and break the aggregated single-card UX. Replaced
    with a direct `1d20 + CHA mod` roll via core `Roll`, staying silent
    so the existing aggregated chat card still works.
  - `canvas.grid.measureDistance(casterToken, t)` for the range filter
    was removed in Foundry v13+. Replaced with
    `canvas.grid.measurePath([a, b]).distance` + a v12 fallback.

- **Condition application threw setting `rounds` (`53d93b0`).** When a
  spell applied a duration condition,
  `Object.assign(effect.duration, data.duration)` in `CombatSettingsSD.mjs`
  threw `Cannot set property rounds of #<Object> which has only a getter`.
  The embedded-effect duration object exposes getter-only fields in v14.
  Switched to spread into a fresh plain object instead — reads via the
  getter are fine, writes go to the new object.

- **Medkit looped "Update Available" forever (`56adc0f`).** Items packed
  under SD 3.6.1 lacked schema fields added in SD 4.x (e.g. `system.formula`).
  After Update, the actor copy carried the schema default `""` while
  the compendium source still had the key absent — `foundry.utils.equals("", undefined)`
  is `false`, so the diff persisted. Added a `_stripEmpty` recursive pass to
  the Medkit's `_cleanData` that drops `undefined`/`null`/`""`/`[]`/`{}`
  from both sides before comparison.

- **Level-up crashed for class-less actors (`413ffa2`).** The enhanced
  header's Level icon routed every actor other than literal "Level 0
  funnel" characters straight to `LevelUpSD`, but the system's
  `LevelUpSD.getData` does `fromUuid(actor.system.class)` and then reads
  `.system` on the result with no null-check — so any actor with an empty
  `system.class` threw `Cannot read properties of null (reading 'system')`
  on open. Now routes class-less actors to `CharacterGeneratorSD`, which
  is meant for class selection anyway. (The underlying null-handling
  bug is in the SD system itself and is worth a separate report.)

- **Character Generator dice button threw on click (`b304e4c`).** SDX's
  patched `_randomizeStats` set `type: CONST.CHAT_MESSAGE_TYPES.ROLL` on
  per-ability roll messages, but Foundry v13+ removed
  `CONST.CHAT_MESSAGE_TYPES` entirely (only `CHAT_MESSAGE_STYLES` remains,
  and it has no `ROLL` value — roll messages are now auto-classified by
  the presence of a `rolls` array). Dropped the `type` field.

- **Character Generator stats didn't update + chat showed only "3d6" (`d96c258`).**
  Three layered regressions: (1) `roll._total` (legacy private field) is
  `undefined` in v14, the public getter is `.total`; (2) wrote to
  `system.abilities[key].base` but SD 4.x migrated `abilities.base →
  abilities.value` so the form input stayed at the default 10;
  (3) `ChatMessage.create({rolls:[…]})` in v13+ doesn't render the dice
  content, only the formula. Switched to `roll.toMessage(...)` to match
  the sibling `_randomizeGold` / `_randomizeAlignment` methods in the
  same patch.

- **Dark-mode chat cards clipped the dice total (`c3df0a4`, `c3ffb17`).**
  `.dice-result` inherited `flex-direction: row` from upstream CSS in
  `sdx-dark-mode`, which let `.dice-formula` eat the full container
  width and pushed `.dice-total` off the right edge of the chat panel —
  visible as cards showing only "3d6" with no rolled total. Forced
  `flex-direction: column` so children stack vertically, then centered
  `.dice-total` horizontally for visual balance.

- **Legacy `.base` field swept module-wide (`f13251e`).** SD 4.x migrated
  both `abilities.X.base → abilities.X.value` and
  `attributes.hp.base → attributes.hp.max`. Migration runs once on data
  load, so existing copies get converted — but **new writes** to `.base`
  land in nonexistent schema fields (silently dropped on save) and
  **reads** return `undefined`. Fixed:
  - `CombatSettingsSD.mjs` (6 reads across target/baseRoll/casterRoll
    contexts). `@strBase`/`@dexBase`/etc. roll variables had been
    silently undefined, quietly breaking any weapon-bonus formula keyed
    on raw ability scores.
  - 3 Wolfshape AE specs (Dire Wolf / Winter Wolf / Wolf). Shapechange
    wrote `system.abilities.{str,dex,con}.base` and
    `system.attributes.hp.base` — all nonexistent in SD 4.x — so stats
    stayed unchanged when transforming. Now write `.value` and `.max`.

- **22 SDX spell items missing damage formulas (`eeb719c`).** SDX spell
  YAMLs were packed under SD 3.6.1 without `system.formula`; SD 4.x
  added that field, so the actor copy carries the default `""` while
  the compendium source has the key absent. Real content drift, beyond
  what the Medkit's empty-default fix can resolve. Sourced canonical
  formulas + `damageType` from `shadowdark.spells` by name match.
  Twenty-two spells now have proper values: Acid Arrow `1d6`,
  Burning Hands `1d6`, Cloud Kill `2d6`,
  Cure Wounds `(1 + (floor(@level.value/2)))d6` (healing),
  Disintegrate `3d8`, Eyebite `1d4`, Fate `1d10`, Fireball `4d6`,
  Flame Strike `2d6`, Frog Rain `1d6`, Lightning Bolt `3d6`,
  Magic Missile `1d4`, Mass Cure `2d6` (healing), Moonbeam `3d6`,
  Pin Doll `2d6`, Poison `1d6`, Prismatic Orb `3d8`,
  Regenerate `1d4` (healing), Smite `1d6`, Swarm `2d6`,
  Thor's Thunder `3d6`, Toadstool `1d6` (healing).

### Added

- **Click the XP row in the enhanced header to edit (`0d7fe5b`).** The
  enhanced header rendered XP as read-only display, but the editable
  input lived on the SD system's Details tab and was easy to miss.
  Clicking the XP row now swaps it for a focused number input;
  Enter / click-away saves to `system.level.xp`, Escape cancels.
  Cursor is `pointer` with a hover underline so the affordance is
  obvious.

### Upgrade notes

- After installing 6.10.20, open the **Shadowdark Extras Medkit** on any
  caster with SDX spells (sheet header → Medkit icon) and click
  **Update All**. This propagates the new `formula` / `damageType` /
  Wolfshape AE-key fixes onto actor-owned spell copies. New imports
  get the values automatically.
- The `LevelUpSD` null-class crash is technically a Shadowdark system
  bug. SDX now routes around it from its own Level icon, but opening
  Level Up from the system's native UI on a class-less actor will
  still crash until the system itself null-guards.

## [6.10.19] — 2026-05-21 — Hotfix: include `data/` in the release package

### Fixed

- **6.10.18 failed to load entirely on fresh installs.** The release zip (and
  the CI release workflow) did not include the `data/` directory, so
  `data/creature-type-map.mjs` — imported by the creature-type feature shipped
  in 6.10.18 — was missing from installs. The failed import cascaded through the
  main module and prevented Shadowdark Extras from loading at all. The release
  package and `.github/workflows/main.yml` now include `data/`.

## [6.10.18] — 2026-05-21 — Multi-level dungeon generator, creature-type mapping, icon fixes

Headline feature: the dungeon generator can now build **multi-level
dungeons** on a single scene, with stairs aligned across floors and joined
by native Foundry v14 `changeLevel` regions. This release also adds runtime
NPC creature-type mapping and fixes several references to core icons removed
in v14.

### Added — Multi-level dungeon generator

The Generator tray panel gains a **Multi-Level** section. Set **Levels**
(2–8) to stack that many floors on one scene, connected by native
`changeLevel` regions so a token taking a stair changes floor while keeping
the same map position.

- **Aligned stairs** — up/down connectors sit at the same x/y on adjacent
  floors, and are always placed inside rooms (never in a doorway or a 1-wide
  corridor).
- **Per-level variation** — upper floors trend toward grand, open halls and
  deeper floors toward tighter, maze-like crypts (**Variation** slider; 0 =
  uniform).
- **Connector variety** — staircases, spiral stairs, ladders, and shafts,
  plus occasional one-way drops and non-adjacent "chutes" that skip a floor.
  Every level always keeps at least one two-way connection, so a floor can
  never become a one-way trap (**Variety** slider; 0 = plain staircases).
- **Links/Floor** controls how many connections join each adjacent pair of
  floors.
- The Levels / Links / Variation / Variety slider values persist between
  sessions.

### Added — Runtime NPC creature-type mapping

NPC creature types are now derived at runtime from a bundled Shadowdark
Tools bestiary (279 monsters → 20 native types), with a per-actor override
flag and an "Apply to World Actors" bake button in the Creature Types app.
Exposed for other modules via
`game.modules.get("shadowdark-extras").api.getCreatureType(actor)` and
`getMappedCreatureType(name)`.

### Fixed

- Replaced 11 ActiveEffect/item icon references that pointed at core icons
  removed in Foundry v14.361, eliminating compendium-load 404s.

## [6.10.17] — 2026-05-20 — Dungeondraft decor packs and Hexplorer marker polish

This release expands the Decor tray into a fuller custom-art workflow:
Dungeondraft object packs can be imported, previewed, selectively
extracted, enabled, disabled, and browsed from the SDX Decor tab. It
also adds Foundry folder import for decor assets and improves Hexplorer
with visible hex-state markers.

### Added — Dungeondraft object pack importer for Decor

GM-only `ApplicationV2` tools now scan `.dungeondraft_pack` files,
preview pack contents, and extract selected object images into
`Data/decor/ddpacks/<packId>/objects/`. Extracted Dungeondraft assets
appear in the Decor browser under pack/category folders and paint using
the same decor placement controls as other imported decor.

Imported packs can be hidden or shown from the Dungeondraft pack manager.
Disabling a pack hides its assets from the Decor tray while leaving the
extracted files in place.

### Added — Foundry folder import for Decor assets

The Decor import dialog can now browse a Foundry-accessible folder and
register every supported image inside it. Folder selection previews as a
folder instead of trying to load the folder path as an image, preventing
404s for paths such as system token directories.

### Added — Hexplorer state markers

When Hexplorer is enabled, hexes now show small map markers for visible
state:

- **Explored / Mapped** — white marker
- **Claimed** — teal marker
- **Show to Players** — green marker

The tray handle button now uses a Font Awesome icon that renders reliably
and its title is clearer: `Hex Tooltip / Hexplorer`.

### Fixed

- Dungeondraft decor assets selected in the tray are now accepted by the
  decor stamp logic instead of being filtered out with `No tiles selected
  in the "symbols" tab`.
- Disabled Dungeondraft packs no longer leak back into the Decor tray via
  the generic `Data/decor/` folder scan.
- The Dungeondraft pack visibility control is now a clickable
  `Shown` / `Hidden` button instead of an inert checkbox affected by
  Foundry's `.disabled` CSS.
- Hexplorer marker-layer teardown is now safe across `canvasReady`
  redraws, avoiding stale PIXI `refCount` errors.

## [6.10.16] — 2026-05-19 — Hex tray navigation, decor import dialog, deterministic Region pairing

Two user-visible features, one architecture cleanup, and a build-format
change. The hex painter tray gains hierarchical folder navigation for
custom assets; a new multi-source decor import dialog (GM-only) can pull
assets from the Foundry library, a local upload, or a web URL.
Template→Region pairing is rewritten to use Foundry v14's shared document
ID guarantee instead of heuristic snapshots. Compendiums move to a YAML
source format under `src/packs/` — diff-able, mergeable, and stable
across Foundry sessions.

### Added — Custom hex tile folder navigation

`Data/hexes/` is now scanned recursively. Subfolders appear as
breadcrumb-navigable directories with quick-access chips that show item
counts. A back button steps up one level; clicking a breadcrumb segment
jumps directly to that depth. The legacy `BIOME_SUBDIRS` mapping
(`hexes/water/`, `hexes/vegetation/`, etc.) is preserved for shallow
layouts so existing folders keep working.

When a search filter is active, results expand to include sub-directory
matches; cleared, the view reverts to direct children of the current
path.

### Added — Multi-source decor import dialog

GM-only `ApplicationV2`-based dialog (`DecorImportApp`) with three tabs:

- **Foundry Library** — browse the existing data tree and register a path.
- **Local Upload** — select files or whole folders. Nested folder
  structure is preserved under `Data/decor/`. Single-file uploads land in
  `decor/Imported/`. Filename collisions get numeric suffixes
  (`wood-2.png`, `wood-3.png`).
- **Web URL** — paste a URL to register against the decor library.

Preview object URLs are revoked on close to prevent memory leaks.

### Fixed — Focus spell tracking now resolves compendium UUIDs

When a spell is cast from a chat card whose `itemUuid` is a compendium
document UUID, the tracker now resolves it to the actor-local item copy
by name + type before storing the tracked id. Prior behavior stored the
compendium id, which broke subsequent `actor.items.get(spellId)` lookups
during focus maintenance rolls.

The cast pipeline also now passes `item.uuid` (full UUID) to
`actor.system.castSpell()` instead of the bare item id, matching the
Shadowdark 4.x signature.

### Changed — Deterministic Region pairing via shared document ID

`MeasuredTemplate.id === auto-Region.id` is a Foundry v14 invariant
(empirically verified on v14.361). The previous heuristic
snapshot-and-diff lookup is replaced with the direct
`template.parent.regions.get(template.id)` lookup. A new
`SDX.templates.getPairedRegion(template)` helper exposes the O(1)
lookup. The `window._lastPlacedTemplateId` global is removed; the
read+write sites now share a `let`-scoped local. `SDX.templates` is
exposed on `module.api` for downstream macro use.

The `deleteRegion` hook binding to `_onDeleteTemplate` is dropped — the
cascading deletion fires `deleteMeasuredTemplate` first, and the second
binding caused double-firing cleanup logic.

### Build — Source-format compendiums (`src/packs/` YAML)

Tracked LevelDB binaries are replaced with YAML source files (one doc
per file) under `src/packs/`. The runtime LevelDB at `packs/` becomes a
build artifact, regenerated by `npm run pack` locally and by CI before
zipping the release. Compendiums are now diff-able, mergeable, and
stable across Foundry sessions. Verified lossless round-trip: 127 docs
unpacked → YAML → repacked → 127 docs.

Fresh-clone setup:

```bash
npm install
npm run pack    # rebuilds packs/ from src/packs/ YAML
```

## [6.10.15] — 2026-05-19 — Socket auth, formula eval, dungeon-painter v14 levels

Three coordinated changes: a security pass on the socket layer and HTML
rendering, a corrected formula evaluator, and a v14-native rewrite of
DungeonPainter's level handling. All verified live on Foundry v14.361 +
Shadowdark 4.0.4 with both GM and player clients connected.

### Fixed — GM socket handlers now authorize callers

All eight `module.socket` handlers that execute privileged work on the GM's
client (`executeMacroAsGM`, `sdxExecuteItemMacro`,
`executeSpellItemMacroAsGM`, `applyHolyWeaponAsGM`,
`applyCleansingWeaponAsGM`, `applyWrathWeaponAsGM`,
`applyWrathToAllWeaponsAsGM`, `sdxIdentifyItemAsGM`) now gate on the
calling user's `OWNER` permission for the target document.

Previously these handlers ran for any caller — a malicious or buggy
client could invoke arbitrary macros, mutate other players' actors, or
identify any item by sending crafted socket payloads. The gate:

```js
const sender = game.users.get(this.socketdata?.userId);
if (!sender) return;
if (!sender.isGM && !actor.testUserPermission(sender, "OWNER")) {
  console.warn(`${MODULE_ID} | Unauthorized ... attempt from user ${sender.name}`);
  return;
}
```

Verified across the bridge: Player1 invoking `sdxExecuteItemMacro` with
an item they do not own is rejected with the expected warning in the GM
console; the same call against a Player1-owned item proceeds.

Socket payloads now travel as UUIDs and the GM rehydrates via
`fromUuid()`, so the auth check happens against the resolved document
rather than caller-supplied IDs.

### Fixed — formula evaluator no longer rewrites to Math.\*

`Roll.safeEval` in v14 evaluates inside a `MATH_PROXY` sandbox that
exposes bare math fn names (`floor`, `ceil`, `round`, `min`, `max`) but
not the `Math` global. The previous remediation pass rewrote bare names
to `Math.floor(...)` etc. before calling `safeEval`, which the sandbox
rejected as "non-numeric result" — every spell formula like
`(floor(@level/2)+1)d6` would throw.

The `Math.*` rewrite has been removed; expressions pass through
`Roll.safeEval` unchanged. Verified with `floor(7/2) → 3`,
`max(1, floor(7/2)) → 3`, `floor(10/3) + ceil(10/4) → 6`.

### Fixed — requirement evaluator reverted to `new Function`

Source-requirement strings on Active Effects use logical and string
operators (`charClass === "wizard"`, `path.includes("holy")`,
`level >= 5 && ancestry === "elf"`) that `Roll.safeEval` cannot evaluate.
The earlier `Roll.safeEval` swap is reverted; requirements run under a
scoped `new Function(...keys, "return (" + req + ")")` evaluator with
actor properties bound as local variables.

### Fixed — XSS in HTML interpolations

User-controlled `img.src`, `alt`, and document `name` values are now
wrapped in `foundry.utils.escapeHTML(... ?? "")` everywhere they are
interpolated into template strings:

- identify chat card (`shadowdark-extras.mjs`)
- NPC attack image rows
- damage card target rows (`CombatSettingsSD.mjs`)
- Tom arena player portraits + assets (`apps/TomPlayerView.mjs`)

### Changed — `renderChatMessageHTML` replaces legacy hook + global monkeypatch

The Shadowdark system's `removeTorchTimer` calls
`html.querySelector(".light-source").remove()` without null-checking.
The previous workaround monkeypatched `Element.prototype.querySelector`
globally to return a dummy element — a footgun that could affect any
selector on any DOM node. The new approach scopes the fix to chat
rendering:

```js
Hooks.on("renderChatMessageHTML", (message, html, context) => {
  if (!element.querySelector(".light-source")) {
    const dummy = document.createElement("div");
    dummy.className = "light-source sdx-dummy-light-source";
    dummy.style.display = "none";
    element.appendChild(dummy);
  }
});
```

`renderChatMessage` (legacy v13 hook) is replaced by
`renderChatMessageHTML` (v14 hook) throughout.

### Changed — Active Effect requirement enforcement off the data-prep hot path

The async `prepareActorData` hook that evaluated source requirements and
scheduled `effect.update` calls via `setTimeout` is gone. Requirements
now run synchronously via `updateActor`, `renderActorSheet`, and
`createItem` event hooks — no more sheet renders blocked by async work
in the data preparation cycle.

### Changed — context menu modernized for v14

Scene context menu entries use `label` and `visible` (v14 properties)
instead of `name` and `condition` (v13).

### Refactored — DungeonPainter level handling

`scripts/DungeonPainterSD.mjs` lost 345 net lines. Documents are now
matched by `levels` membership rather than `elevation` tolerance, which
fixes incorrect tile/wall identity on multi-floor scenes where two
levels share grid coordinates with `elevation: 0`.

- `documentMatchesLevel(doc, levelContext)` centralizes the membership
  check; used by fill, delete, door placement, and wall rebuild.
- `rebuildWallsForLevel(scene, levelContext, opts)` unifies the GM-local
  and player-socket rebuild paths — no more divergence between
  "rebuild from GM canvas action" and "rebuild from player paint event".
- Dead v14 Scene fallbacks removed (`scene._view`, `scene.initialLevel`,
  `scene.firstLevel` — none of these exist in v14.361).
- `getSceneLevelContextForElevation` now uses range containment
  (`bottom <= z <= top`) instead of exact `bottom === z`.
- `applySceneLevelData` no longer clobbers caller-supplied elevation
  values; only defaults to `0` when the caller omits it.
- Probe-tile fill path removed; eliminated the risk of duplicate
  first-cell tiles when a player painted while a probe was in flight.

Verified live on a two-level test scene: painting overlapping grid
coordinates on `defaultLevel0000` and an `Upper` level keeps each
level's tiles, walls, and drawings independent. Deleting on one level
leaves the other intact.

### Repo hygiene

`.gitignore` updated to exclude release artifacts (`module.zip`,
`*.zip`), agent scratch (`.planning/`, `GEMINI.md`, `CLAUDE.md`,
`AGENTS.md`), and the Foundry LevelDB lock sentinel
(`packs/**/LOCK`). Local planning docs and per-agent config files no
longer enter `git status`.

## [6.10.14] — 2026-05-18 — Module API security hardening

Implements all of `SECURITY-PLAN-Module-API.md`. Five coordinated additions
that tighten the `module.api` surface against malicious modules and accidental
destructive automation, without breaking any legitimate caller.

The 6.10.13 work (clutter return + `placeDungeonDecor`) is bundled into this
release — both sets of changes ship together as 6.10.14.

### Added — `gmOnly()` wrapper on destructive functions

12+ mutating functions on `module.api` are now wrapped to refuse non-GM
callers with a clean error:

```
SDX | <name>: requires GM permission
```

Read-only functions (`getConditionsData`, `generateRandomSeed`, etc.) stay
open to all users. Players running macros, third-party player modules, or
socket-driven calls can no longer call destructive SDX operations even when
the bridge accepts the call.

Verified end-to-end with a Player1 user connected via the bridge:
- `generateDungeon` from Player1 → rejected with the permission error
- `getSceneLevelContext` from Player1 → succeeded as expected
- `getConditionsData` from Player1 → returned the full conditions registry

### Added — input validation and clamping on `generateDungeon`

Absurd values are now silently clamped at function entry instead of letting
the generator hang Foundry. The new `safeConfig` block in
`DungeonGeneratorSD.mjs` enforces:

| Field | Min | Max |
|---|---|---|
| `roomCount` | 1 | 50 |
| `stairs` | 0 | 10 |
| `stairsDown` | 0 | 10 |
| `clutter` | 0 | 20 |
| `density` | 0 | 1 |
| `branching` | 0 | 1 |
| `roomSizeBias` | 0 | 1 |
| `wallThickness` | 1 | 100 |
| `wallColor` | hex format `/^#[0-9a-f]{6}$/i` | (rejected → default `#5C3D3D`) |
| `seed` | string, max 100 chars | (non-string → "default") |

Verified: `generateDungeon({roomCount: 99999})` clamps to 50 rooms (~1500
tiles) instead of attempting 99,999 rooms (would crash Foundry).

### Added — asset path allowlist on `placeDungeonDecor`

The `src` parameter is now validated against a prefix allowlist before any
tile is created:

- `modules/shadowdark-extras/`
- `worlds/`
- `fa-nexus-assets/`
- `systems/shadowdark/`

A call with `src: "https://evil.com/tracker.png"` or any unallowed path
throws cleanly:

```
SDX.placeDungeonDecor: src "..." not in allowlist
```

Closes a real attack vector: a malicious macro that called
`placeDungeonDecor` with a remote URL would have caused Foundry to fetch
the URL, leaking the GM's IP and revealing the world's state.

### Added — `api.internal.*` namespace for unstable helpers

The `module.api` top-level surface is now the **stable public contract**.
Implementation helpers that were exposed for cross-module use but aren't
part of the long-term API have been moved to `module.api.internal.*`:

- `internal.applySceneLevelData`
- `internal.getSceneLevelContext`
- `internal.getDungeonBackground`

Anything under `internal.*` may change without notice. Anything at the top
level is a stable contract.

**MCP caveat:** the current `foundry-mcp-live` `call_module_api` tool does
flat key lookup (`api[fn]`), so dotted paths like `internal.getSceneLevelContext`
aren't reachable through MCP yet. Reported upstream; the bridge handler
needs `resolveDotted()` traversal to support nested namespaces. Direct
callers (macros, other modules) reach `internal.*` normally.

### Added — `audited()` wrapper for forensics

Every entry on `module.api` (public + internal) now logs to console on
invocation:

```
[SDX.api] generateDungeon called by: <caller stack frame>
```

Searchable when investigating "who clobbered scene X?" — zero behavior
change, just paper trail.

### Added — `force` flag on `clearGeneratedTiles`

`clearGeneratedTiles` now shows a confirmation `DialogV2` by default
(safer for accidental clicks). Autonomous callers pass `{ force: true }`
to bypass:

```js
await api.clearGeneratedTiles({ force: true });   // skips dialog
await api.clearGeneratedTiles();                  // prompts user → { cancelled: true } if dismissed
```

### Documentation updates

`SDX-MCP-DUNGEON-API.md` now documents:
- The GM-permission requirement (with the exact error string)
- The hard caps on every numeric config parameter
- The `force: true` opt-out pattern for `clearGeneratedTiles`
- The `internal.*` namespace and its instability promise

---

## [6.10.13] — 2026-05-18 — Dungeon clutter return value + `placeDungeonDecor` helper

Extends 6.10.12's multi-level orchestration API with clutter (decor)
support, so MCP / external automation can see exactly what the
generator placed AND drop additional narrative decor at specific
positions.

### Added — `generateDungeon` now returns clutter positions

The return value gains a `clutter` array alongside `stairsUp` and
`stairsDown`:

```js
{
  stairsUp:   [{ x, y, gridX, gridY }, ...],
  stairsDown: [{ x, y, gridX, gridY }, ...],
  clutter:    [{ src, x, y, width, height, gridX, gridY }, ...]
}
```

Each clutter entry includes the source asset path, pixel position,
pixel size, and grid coords. Useful for downstream tooling that
wants to know exactly what decor exists where (e.g. for narrative
agents adding context around a fountain or statue).

### Added — `placeDungeonDecor(opts)` helper on `module.api`

Manual decor placement for cases where the generator's random
selection isn't enough — agents can drop a specific tile (boss
throne, trap marker, narrative prop) at a known position. Companion
to `generateDungeon`'s clutter array.

```js
await game.modules.get("shadowdark-extras").api.placeDungeonDecor({
  sceneId,
  src: "modules/shadowdark-extras/assets/Dungeon/clutter/statue-100x100.png",
  x: 1500, y: 1000,
  width: 100, height: 100,
  centered: true,           // subtract w/2, h/2 from x/y
  levelId: "<levelId>"      // scope to a specific floor
});
// → { id, x, y, width, height }
```

The helper handles centering, attaches the SDX `dungeonClutter` flag
(so the tile can be identified or cleared by other module tools),
and scopes the tile to a specific v14 Level ID.

### Fixed — two bugs in Gemini-supplied clutter loop

Caught and patched during smoke-testing:

1. **`gridSize` was undefined in `generateDungeon` scope.** Clutter
   placement referenced `gridSize` (lowercase) but only `GRID_SIZE`
   (module-level constant) is in scope. Result: `Math.ceil(item.w /
   undefined)` → `NaN`, which propagated and caused the whole
   generation to throw silently. Fixed to use `GRID_SIZE`.

2. **Typo in occupancy tracking.** The occupancy `Set` was being
   populated with the wrong row coordinate (`${gx + ox},${oy + oy}`
   instead of `${gx + ox},${gy + oy}`) — would have caused
   incorrect collision detection between adjacent decor items.
   Fixed.

### Cleanup — deduplicated `module.api` registrations

The 6.10.12 wire-up accidentally registered `placeChangeLevelRegion`
and `placeDungeonSurface` twice in the same `module.api` object.
Functionally harmless (the second assignment overwrote the first
with itself) but ugly. Consolidated into a single block.

### Added — `SDX-MCP-DUNGEON-API.md` documentation

New top-level doc covering the dungeon orchestration API surface,
return shapes, end-to-end workflow with the foundry-mcp-live MCP
server. Useful reference for agents or anyone building on top of
the API.

---

## [6.10.12] — 2026-05-18 — Dungeon elevation fix + multi-level orchestration API

Two related drops shipped together.

### Fixed — dungeon-generator tiles now use `elevation: 0` instead of the level's bottom

Reported by upstream dev: "creates the tiles at wrong elevation
(right level, but elevation should be 0, instead it reads the
elevation of the level)."

Tiles and drawings should sit at `elevation: 0` and carry their level
membership through `doc.levels = [levelId]` — that's how v14 native
levels expect the data. The dungeon generator was instead writing
`elevation: levelContext.elevation` (the level's bottom, e.g. 20 for
Second Floor), double-encoding the slab.

Fix had two leak points; both plugged:

1. `scripts/DungeonPainterSD.mjs::applySceneLevelData` — the obvious
   source. Non-Wall branch now writes `doc.elevation = 0`. Wall
   branch unchanged (walls correctly need absolute `wall-height`
   coordinates).

2. `scripts/DungeonGeneratorSD.mjs::createWithElevation` — the
   silent override. After `createEmbeddedDocuments` resolved, this
   helper was post-updating Tile and Drawing docs with
   `elevation: <captured level bottom>`, undoing fix #1. Both
   branches now write `elevation: 0`.

Validated end-to-end on Restored Keep across all 4 floors including
the basement (elevation -20 to 0): newly-generated tiles all came
back with `elevation: 0`. Walls retained `wall-height: {bottom: 20,
top: 40}` on Second Floor, correctly absolute. No regression on
single-level scenes (the fix is a no-op when `levelContext.elevation
=== 0`).

### Added — `module.api` helpers for multi-level dungeon orchestration

Three additions to support fully-autonomous multi-level dungeon
generation (where an agent or external integration can build a scene
with multiple floors, generate dungeons per floor, and link stairs
between floors without human clicks).

**1. `generateDungeon` now returns stair positions**

The function previously returned nothing. It now returns:

```js
{
  stairsUp:   [{ x, y, gridX, gridY }, ...],
  stairsDown: [{ x, y, gridX, gridY }, ...]
}
```

Caller can now know where stair tiles were placed, which makes it
possible to drop `changeLevel` regions at the correct positions to
make the stairs actually transition tokens between floors.

**2. `placeChangeLevelRegion(opts)` — new helper on `module.api`**

Wrapper that creates a Region with the v14-native `changeLevel`
behavior at a given position, bridging two specified levels.
Companion to `generateDungeon`'s stair-position output.

```js
const api = game.modules.get("shadowdark-extras").api;
const { stairsUp } = await api.generateDungeon({ stairs: 1, ... });
const stair = stairsUp[0];
await api.placeChangeLevelRegion({
  sceneId, x: stair.x, y: stair.y,
  levels: [groundLevelId, upperLevelId],
  movementActions: []   // [] = walk, ["climb"] = ladders
});
// Token walking onto that region now triggers "Move to Upper?" dialog.
```

**3. `placeDungeonSurface(opts)` — new helper on `module.api`**

Walks every dungeon-generated tile on a given level and creates a
single Region with the `defineSurface` behavior whose `shapes[]` is
one rectangle per tile. This tells Foundry v14 "this is the walkable
floor of this level" — used by token spawn/movement logic.

```js
await api.placeDungeonSurface({ sceneId, levelId: groundFloorId });
// → { id, name, tileCount }
```

Implementation lives in new module `scripts/DungeonRegionsSD.mjs`.

**End-state flow** (fully autonomous via the foundry-mcp-live MCP
server's tools + this API):

```js
const { id: sceneId } = await create_scene({ name: "Procedural Dungeon" });
await add_scene_level({ sceneId, name: "Ground",   bottom: 0,  top: 20 });
await add_scene_level({ sceneId, name: "Upper",    bottom: 20, top: 40 });

const { levels } = await get_scene_levels({ sceneId });

for (const floor of levels) {
  await set_canvas_level({ sceneId, levelId: floor.id });
  const { stairsUp, stairsDown } = await api.generateDungeon({
    seed: floor.name, roomCount: 5, stairs: 1, stairsDown: 1
  });
  await api.placeDungeonSurface({ sceneId, levelId: floor.id });
  for (const s of [...stairsUp, ...stairsDown]) {
    await api.placeChangeLevelRegion({
      sceneId, x: s.x, y: s.y,
      levels: [floor.id, adjacentFloor.id]
    });
  }
}
```

Phase 4 of the roadmap (cross-floor stair *alignment* — picking
room layouts so the up-stair on floor N lands at the same (x, y)
as the down-stair on floor N+1) remains future work.

---

## [6.10.11] — 2026-05-18 — Levels-aware spell regions + elevation badge + GM unidentified-item display + AA overhaul + public module.api

Five drops shipped together.

### Fixed — spell templates now respect Levels (caster's floor only)

Dev-provided fix for the bug originally reported in 6.10.9/6.10.10:
when the caster was on an upper level, AoE spells (Fireball, Lightning,
Sleep, Web, etc.) silently affected nobody — the template placed at
elevation 0 while caster + targets were at elevation 20.

Rather than a band-aid elevation default, the dev's solution is a
proper v14 Region-aware rewrite of `TemplateEffectsSD.mjs`:

- `_isSameLevel(tokenLevelId, doc)` — checks `RegionDocument.levels`
  (which v14 auto-populates when a Region is created from a
  MeasuredTemplate) AND `flags.shadowdark-extras.casterLevelId`
  (a new flag written at template-creation time by the casting code,
  for the MeasuredTemplate path)
- `getTokensInTemplate` walks the auto-created Region when present
  to read levels; falls back to the MeasuredTemplate placeable otherwise
- `getTemplatesContainingToken` and `getTemplatesContainingPoint` now
  prefer `RegionDocument#testPoint({x, y, elevation})` — the v14-native
  API that handles elevation slabs natively. Falls back to the
  placeable's `testPoint` (and finally to raw `shape.contains`) for
  pre-v14 Foundry
- Token movement detection now also fires on `level` and `elevation`
  changes, not just `x`/`y`. A token moving between floors triggers
  the same `onEnter`/`onLeave` logic as walking into/out of a region
- New `onCreation` trigger separate from `onEnter` — fires for tokens
  already inside a template *at placement time*, distinct from tokens
  that walk in afterwards. Resolves the long-standing "drop Web on
  enemies, conditions don't apply" report cleanly
- `deleteRegion` hook added alongside `deleteMeasuredTemplate` so
  effect cleanup happens whichever document gets removed first

End-user behaviour: tokens visible on a balcony two floors up are no
longer caught by a Fireball cast on the ground floor. Tokens on the
caster's own floor (matching `level` ID or matching `elevation`
exactly) are affected as before.

### Changed — Automated Animations integration overhaul

`AutoAnimationsSD.mjs` rewritten by the dev (~2KB larger). Properly
integrates via the `AutomatedAnimations-WorkflowStart` hook to gate
animations on roll outcome:

- Critical failures: never animate
- Critical successes: always animate
- Attack/spell with target: animate only on success
- Spells without target: configurable via new `aaAnimateSpellsWithoutTarget`
  setting (defaults true)
- Weapons without target: always animate (they were used)
- Item-card pre-roll messages: blocked (these are the "Roll Attack"
  preview cards, not actual rolls)
- System-native messages (healing, etc.) without `flags.shadowdark.isRoll`
  pass through to AA unchanged

New world setting `SDX.Settings.AAIntegration.Name` (default on,
`requiresReload`) toggles the whole integration. The
`preCreateChatMessage` hook also injects `data-item-id` into messages
that ship only `data-uuid="Actor.X.Item.Y"`, so AA can resolve the
item without monkey-patching SD's templates.

### Added — persistent elevation badge on placed templates

SDX's `place()` already shows an elevation overlay during placement
(adjusted via Alt+wheel), but the overlay was destroyed once the
template committed. Without it the only feedback for "this template
is at the wrong z" was "the spell affected no one" — silent failure.

New module `TemplateElevationBadgeSD.mjs` attaches a small `el N`
label as a PIXI child of the placeable's container whenever
`elevation !== 0`. The label moves with the template, cleans up on
delete, and stays out of the way at ground level (no badge for
elevation 0, to avoid cluttering single-floor scenes).

### Added — GM-side display of unidentified items (restored)

When SDX dropped its custom identification UI in 6.10.5 (in favour of
SD 4.x's native system), the visual hint that flagged unidentified
items in the GM's inventory view went with it. Restored via a small
new module `UnidentifiedDisplaySD.mjs`:

- Hooks `renderActorSheet`, `renderItemDirectory`,
  `renderCompendium(Directory)`
- For GM viewers only, rewrites the visible item name to
  `Unidentified Armor (Chainmail)` — the unidentified name with the
  real name in parens
- Players continue to see just the unidentified name
- DOM-only patch — no data is mutated, no flags written

### Added — Public `module.api` surface for automation / scripting / MCP

**New feature, not previously available.** SDX now exposes a documented
set of functions on `game.modules.get("shadowdark-extras").api`, so
macros, third-party modules, the `foundry-mcp-live` server, or any
external automation can drive SDX features directly — no monkey-patching
or reaching into internals required.

The previous `module.api` only exposed a small handful of spell helpers
intended for spell macros. This release widens it to cover the dungeon
generator, hex generator, scene-level helpers, and the existing
weapon/identify/shapechanger entry points that were registered
elsewhere in the codebase.

**Available functions** (call any of them as
`game.modules.get("shadowdark-extras").api.<fn>(...args)`):

- **Map generation**
  - `generateDungeon(config)` — procedural dungeon on the active scene.
    Takes `{seed, roomCount, density, branching, roomSizeBias, symmetry,
    stairs, stairsDown, clutter, useTexture, wallShadows, wallColor,
    wallThickness}`. GM only.
  - `generateHexMap(params)` — procedural hex map
  - `clearGeneratedTiles()` — wipe generated tiles on the active scene
  - `getGeneratorSettings()` / `setGeneratorSettings(settings)` —
    read/write the dungeon generator's stored config
  - `generateRandomSeed()` — fresh seed string for the generator

- **Scene / levels helpers**
  - `getSceneLevelContext(scene?, preferredLevelId?)` — returns
    `{levelId, elevation, rangeTop}` for the active or supplied scene
  - `applySceneLevelData(doc, type, levelContext?)` — annotates a
    placeable doc with level/elevation flags so it lives on the
    intended floor (used by the dungeon generator internally; callable
    for custom tooling)
  - `getDungeonBackground()` — returns the configured dungeon
    background tile path

- **Spells / focus tracker**
  - `startDurationSpell(...)`, `endDurationSpell(...)`,
    `registerSpellModification(...)`, `getActiveDurationSpells(...)`,
    `showConditionsModal(...)`, `getConditionsData()`

- **Magic weapon dialogs**
  - `showHolyWeaponDialog()`, `applyHolyWeapon(...)`,
    `applyWrathWeapon(...)`, `applyWrathToAllWeapons(...)`,
    `showWrathWeaponDialog()`, `applyCleansingWeapon(...)`,
    `showCleansingWeaponDialog()`

- **Shapechanger**
  - `showShapechangerDialog()`, `applyShapechanger(...)`,
    `revertShapechanger(...)`

- **Identification**
  - `isUnidentified(item)`, `getUnidentifiedName(item)`,
    `identifyItem(item)`, `showIdentifyDialog(...)`,
    `showItemReveal(...)`

**Reachable via foundry-mcp-live ≥ v0.11.1:** the MCP's
`call_module_api({moduleId, fn, args})` tool routes directly to this
surface. Example test that's now possible end-to-end:

```jsonc
call_module_api({
  moduleId: "shadowdark-extras",
  fn: "generateDungeon",
  args: [{ seed: "mcp-001", roomCount: 6, density: 0.7, stairs: 1 }]
})
```

Discovery affordance: passing an unknown `fn` name returns an error
listing every callable function on the surface, so agents (and humans)
can introspect what's available without reading source.

**Author note:** anything not on this list is internal and may change
without warning. If you depend on something that isn't exposed,
open an issue — it's easier to add it cleanly than to monkey-patch
around it.

---

## [6.10.10] — 2026-05-17 — TemplateEffects containment alignment

Defensive consistency change — not a confirmed bug fix. A tester
reported template effects not applying on initial drop until tokens
exited and re-entered the area, but the issue could not be reliably
reproduced. Either way, the underlying difference in containment
math was worth straightening out.

### Changed — TemplateEffectsSD containment uses `placeable.testPoint`

`TemplateEffectsSD.mjs` had three containment helpers
(`getTokensInTemplate`, `getTemplatesContainingToken`,
`getTemplatesContainingPoint`) that tested membership via the raw
PIXI shape:

```js
template.shape.contains(token.center.x - anchorX, token.center.y - anchorY)
```

This worked in v13 where `shape` was a PIXI primitive centered at
origin, but in v14 the placeable's shape can be in a different
coordinate space — particularly when the placeable was just created
and its first refresh hasn't completed. Meanwhile, SDX's own
`getTokensInTemplate` in `shadowdark-extras.mjs` uses
`templateObject.testPoint(t.center)` directly, which delegates to the
PlaceableObject's `testPoint` method that handles the shape↔world
transform internally and remains correct from creation onward.

All three helpers now mirror SDX's pattern: prefer
`template.testPoint(worldPoint)`, fall back to the local-coord
`shape.contains()` if `testPoint` isn't available (older Foundry
builds). Initial-drop and movement-enter paths now share the same
proven-working containment math.

No behavioural change expected for users who weren't seeing the
phantom bug. The fallback guarantees backward compat.

---

## [6.10.9] — 2026-05-17 — Template effects on-drop + non-damage spell chat card

Two fixes around template-based spells:

### Fixed — template effects (Web, Sleep, etc.) now apply on initial placement

Dev-provided patch to `TemplateEffectsSD.mjs`. Previously, dropping a
template on top of existing tokens (e.g. casting Web over a group)
did NOT apply the spell's effect — tokens had to exit and re-enter
the template area to receive it.

Two interlocking causes:

- The `createMeasuredTemplate` hook gated initial-enter triggers on a
  `!config.initialEnterTriggered` flag that was set by the casting
  code, so the very first enter never fired. Guard removed —
  deduplication already lives inside `applyTemplateConditions`.
- The hook's wait-for-shape-ready was a fixed 100 ms sleep; v14
  template `.shape` resolution sometimes takes longer. Replaced with
  a polling loop that retries up to 1 s.

Side benefit: read the template `flags` BEFORE any `setFlag` call,
since v14 silently drops post-create `setFlag` on MeasuredTemplate
documents (part of the template→region deprecation).

### Fixed — non-damage spells no longer show cast roll as damage breakdown

SDX damage card was rendering the spell **cast** roll (e.g. `1d20 + 14`
for Sleep's spellcasting check) as the damage breakdown for effect-only
spells like Sleep and Web. Result was a misleading `22 = 8 + 14` line
inside the SDX card, duplicating the cast roll already shown in the SD
card above.

Root cause was a fallback chain in `buildRollBreakdown()` (`CombatSettingsSD.mjs`):

```js
const roll = spellRollFromFlag || damageRollData || messageRoll || spellRoll || npcBaseRoll;
//                                                  ^^^^^^^^^^^ wrong
```

`messageRoll` is the SD "main" roll (cast/attack d20), not damage —
that belongs to the SD card above. For non-damage spells where
`damageRollData` is null, this fallback caught the cast roll and
rendered it as damage. A secondary fallback to
`window._lastSpellRollBreakdown` had the same leak.

Both fallbacks removed. `buildRollBreakdown` now returns null when no
real damage roll exists, and the breakdown section is omitted from
the card entirely. The "APPLY EFFECTS" header + target list still
render for effect-only spells, since those are legitimately useful.

---

## [6.10.8] — 2026-05-17 — Dark-mode CSS hotfixes (chat text + pause font)

Three CSS regressions in dark-mode that were visible since SD's 4.x
update — neither newly introduced nor previously catalogued. All three
are scoped to `body.sdx-dark-mode`, so non-dark-mode users were never
affected.

### Fixed — chat-card sub-headings now legible

SD v4 renamed the chat-card markup; the "Attack Roll" / "Damage Roll"
sub-headings now ship under `.chat-message .message-content .sub-heading`,
which inherits the default chat-message text color. On SDX's dark
damage-card background that read as dark-grey-on-dark.

```css
.chat-message .message-content .sub-heading { color: white; }
```

### Fixed — character name in chat header

`.message-sender` (the speaker name on each chat card) was inheriting
the same dark color and showed as black-on-dark in dark mode. The
existing dark-mode rule already styled font-family / font-size; just
added the missing `color: white`.

### Fixed — "Game Paused" overlay font restored to JSL Blackletter

`body.sdx-dark-mode` redefines `--font-header` to `"Montserrat-medium"`
for SDX's own themed UI, but the SD system's `#pause figcaption` uses
`var(--font-header)` directly, so the override cascaded onto the pause
overlay and replaced SD's intended blackletter font with a plain
sans-serif. Surgical restore:

```css
body.sdx-dark-mode #pause figcaption {
    font-family: "JSL Blackletter", sans-serif;
}
```

Specificity (0,1,1,1) cleanly overrides SD's `#pause figcaption`
(0,1,0,1) only when dark mode is active. Vanilla SDX (no dark mode)
remains unchanged.

---

## [6.10.7] — 2026-05-17 — Preroll bonuses, healing-spell damage roll, chat card cleanup

Four behaviour fixes from upstream dev (`e3f5de0`).

### Fixed — preroll dialog now shows weapon damage bonuses (`shadowdark-extras.mjs`)

The "Attacking with Longsword" preroll dialog previously listed only
hit bonuses. Damage bonuses (e.g. `Mighty (+1)`, `MAGIKA (+1d4)`) were
applied silently to the final chat result, so the player had no way to
see the expected damage range while choosing Advantage/Normal/Disadvantage.

Now:
- Damage bonuses are baked into the dialog's Damage Roll formula
  (`1d8 + 1 + 1d4` instead of just `1d8`)
- The tooltip line below the formula lists each contributing bonus
  with its formula in parens — e.g. `Mighty (+1), MAGIKA (+ 1d4)`
- The wrapper path that previously double-baked damage bonuses has
  been removed; comment now points to `calculateWeaponBonusDamage()`
  as the single source of truth

### Fixed — healing spells no longer use d20 cast roll as damage (`CombatSettingsSD.mjs`)

For spells like Cure Wounds, the damage-card pipeline was reading
`message.rolls[message.rolls.length - 1]` as a fallback when no roll
matched the damage formula. That fallback would grab the **d20 cast
roll** (success/fail check) and use its value as the healing amount.

Now the matcher returns `null` if no roll matches the formula, and a
new pending-roll guard bails cleanly when `rollDamageFromMessage()`
hasn't yet attached the async damage roll to `message.rolls`. The
subsequent `msg.update({rolls})` re-render picks up the correct value.

### Fixed — weapon damage bonus no longer double-counted in chat (`CombatSettingsSD.mjs`)

When `renderRollDialogSD` bakes the damage bonus into the roll formula
(so the preroll dialog displays the correct total), the final chat
card was also calling `calculateWeaponBonusDamage()` and **adding the
same bonus again**. Result: a +1 Mighty bonus contributed twice.

Fixed by:
- New `_sdxDamageBonusInFormula` / `sdxBonusInDamageFormula` config
  flags signal upstream-baked bonuses
- Persisted as `bonusInFormula` inside `weaponBonusResults` so the
  final render can read it after DataModel serialisation strips
  underscore-prefixed keys
- When `bonusInFormula` is true, `totalDamage` only adds the
  critical-hit bonus, not the regular bonus
- `buildRollBreakdown()` also receives zeroed-out `bonusFormula` /
  `bonusRollResults` so the UI doesn't render an extra breakdown term

### Changed — SD chat card visually integrated with SDX card

When the SDX damage card is shown, the SD chat card is now restructured
in-place to reduce redundancy:
- The weapon icon/name row is moved **above** the "Attack Roll" heading
  so it reads as the card's header
- The redundant Targets sub-section is hidden (SDX already lists targets)
- The card gets an `.sdx-integrated` class hook for future CSS theming

---

## [6.10.6] — 2026-05-17 — AE library expansion, multi-level dungeons, live weapon-anim preview

Three feature drops bundled together; no breaking changes.

### Added — pack-sdxeffects: 13 new Active Effects (`7353f9b`)

Cross-referenced the [official Shadowdark AE wiki](https://github.com/Muttley/foundryvtt-shadowdark/wiki/Active-Effects)
against our pack inventory and filled coverage gaps the system actually
reads. Pack now ships 127 effects (was 114).

New entries:

- **Extra Damage Die** family (5 variants) — `system.roll.attack.extra-damage-die.{all|melee|ranged|<weapon-name>|<property>}`
  for adding a bonus damage die on top of the base damage roll
- **Attack Bonus — property-targeted** (3 variants) — bonus to-hit
  scoped to weapons with a specific property (e.g. `finesse`, `loading`,
  `versatile`)
- **Damage Bonus — property-targeted** (3 variants) — same idea on the
  damage roll
- **Upgrade Damage Die (this)** — bumps the equipped weapon's damage
  die one step (d6 → d8 → d10 → d12)
- **Shield AC Bonus** — `system.bonuses.acBonus` keyed for shields

All entries use the SD 4.x change format (`{type: "add", phase:
"initial", priority: 0}`), not legacy numeric modes. Verified live
against `system.roll.attack.extra-damage-die.all` resolution path.

### Added — Multi-level dungeon generator (`b910a2c`)

Dungeon generator and painter now place rooms, walls, tiles, and tokens
at the correct scene level when the Levels module is active OR when
Foundry v14's native `flags.levels` field is set on the scene.

New exports in `DungeonPainterSD.mjs`:

- `getSceneLevelContext(scene)` — returns `{levelId, elevation, rangeTop}`
- `applySceneLevelData(doc, type, ctx)` — tags placeables with
  `elevation`, `levels[]`, `flags.levels.rangeTop`,
  `flags['wall-height'].{bottom, top}`
- `getCurrentElevation()`, `getDungeonBackground()`,
  `ensureBackgroundDrawing()` — helpers for the painter UI

New helpers in `DungeonGeneratorSD.mjs`:

- `clearSceneAtLevel(scene, levelContext, levelsActive)` — only deletes
  dungeon-flagged docs at the matching level, leaving other levels'
  content untouched
- `waitForDungeonCanvasReady` / `waitForDocumentLayerReady` — prevents
  `createEmbeddedDocuments` race against scene resize
- `createWithElevation(type, docs, chunkSize)` — post-create batch
  update for `wall-height` and `levels.rangeTop`

Tested on a scene with native v14 `levelId: "defaultLevel0000"`,
`rangeTop: 20`. Sample tile tagged correctly; sample wall got
`flags['wall-height']: {bottom: 0, top: 20}`. Backward-compatible —
on scenes without level data the generator behaves exactly as before.

### Changed — Live preview for weapon animations (`18eac6f`)

The WeaponAnimationConfig dialog now plays the animation on the active
token(s) as you tweak the form. No more save → unequip → re-equip
cycle to see what a rotation/scale/glow change looks like.

`WeaponAnimationSD.mjs::playWeaponAnimation(token, item, configOverride)`
now accepts an optional `configOverride` — when present, that object
is used as the animation config instead of reading `item.getFlag(...)`.
That lets the dialog hand the in-progress form values to the same
playback function the saved flag uses, so preview and saved behaviour
are pixel-identical.

`WeaponAnimationConfig.mjs` gains:

- `_readCurrentConfig()` — reads the form into a config object
  (single source of truth — also reused on Save)
- `_scheduleLivePreview()` — 350ms debounce on input/change events
  so dragging a slider doesn't spam Sequencer
- `_livePreviewAnimation()` — finds every active token for the item's
  parent actor and replays the animation with the override config

On Cancel, the animation replays from the **saved** flag so any
unsaved tweaks revert visually. Verified live: 3 rapid input events
collapsed to 1 preview call; rotation=90 propagated through
`_readCurrentConfig` → `_livePreviewAnimation` correctly.

---

## [6.10.1] — 2026-05-17 — FilePicker deprecation cleanup

Foundry v13+ namespaces `FilePicker` under `foundry.applications.apps.
FilePicker.implementation`. The legacy global still works but emits a
deprecation warning on every use — and SDX uses FilePicker in 21 files
(asset browsing for hex painter, dungeon painter, scene exporter,
sheet image pickers, etc.).

Fix: each file aliases `const FilePicker = foundry.applications.apps.
FilePicker?.implementation ?? globalThis.FilePicker;` near the top, so
the rest of the file uses the local non-deprecated reference with no
per-callsite rewrites. Falls back to the global on older Foundry
versions.

Files touched: DungeonPainterSD, DungeonGeneratorSD, DungeonGenerator,
HexTooltipSD, PinStyleEditorSD, MaphubViewerApp, IconPickerSD,
SheetEditorConfig, SceneExporter, SceneImporter, NPCAttackSheetSD,
NPCFeatureSheetSD, ClassAbilitySheetSD, BackgroundSheetSD,
PotionSheetSD, WeaponAnimationSD, apps/TomEditors, shadowdark-extras.

---

## [6.10.0] — 2026-05-16 — Shadowdark 4.x / Foundry v14.361 compat sweep

Multi-day sweep landing SD 4.x compatibility across every spell, weapon,
chat-card, and template flow. 12-commit chain (`0006a89` → `3e65f27`)
with per-phase commits preserved for revertability. Cross-reviewed by
Codex and Gemini through 9 + 2 rounds respectively before execution.

### Added

- **`scripts/sd4Compat.mjs`** — central compatibility helper module
  (`747a0ad`). 201 lines, four exports consumed by every other sweep
  target so the SD 3.x → 4.x shape change is read in exactly one place:
  - `readSdRollOutcome(message)` →
    `{mainRoll, total, isSuccess, isCriticalSuccess, isCriticalFailure, isMasked}`.
    Uses `message.rolls.find(r => r.type === "main")` (NOT `rolls[0]` —
    index is not guaranteed). `isMasked` distinguishes "can't see this
    whispered roll" from "the roll failed" so actor-mutating side
    effects can skip silently on non-recipient clients.
  - `readSdDamageRoll(message)` → `{roll, total}`. Separates the
    damage-typed roll from the main roll; mixing them used to
    silently feed the main attack roll into damage formulas.
  - `resolveCardContext(message, html)` →
    `{actorId, itemUuid, itemId, rollConfig}`. SD 4.x `rollConfig`
    flag takes precedence over the legacy `.chat-card` / `.item-card`
    DOM lookup; tolerates `cast.spellUuid` as well as `itemUuid`.
  - `getActorStats(actor)` → `{hp, hpMax, ac}` reading
    `system.attributes.*` (v4) with `system.hp.*` / `system.ac.*`
    fallback.
- **Active Effect Compendium (`pack-sdxeffects`)** — native Foundry v14
  `ActiveEffect` primary document library. Contains 114 drag-and-drop
  effects:
  - 17 custom SDX advantages/disadvantages mapped to v4 data paths.
  - 97 cloned predefined system effects for unified library access.
  - Manual 404 audit fix for 16 core icon paths (teal potions, red scrolls).
- **Chat-card apply-state persistence** (`3e65f27`) — `damageApplied`
  and `conditionsApplied` flags on the chat message survive re-renders
  so the buttons render as disabled "APPLIED" and the click handler
  hard-blocks a second apply. DOM `data-already-applied` attribute
  provides a parallel guard across tab-switch rebuilds.

### Fixed — SD 4.x roll-shape migration

- **15 main-roll callsites + 3 damage-roll callsites** routed through
  `sd4Compat` helpers:
  - `CombatSettingsSD.mjs` (`ee7d266`) — 12 main + 2 damage spread
    across the wand-success gate, crit-double-duration, item-give,
    template gate, save-DC extraction, aura cast, spell-effects gate,
    crit-damage doubling, damage total, crit-hit bonus dice,
    auto-apply guard, duration-tracker start, and damage breakdown.
    Each callsite now decides explicitly what to do on
    `isMasked === true`; actor-mutating sites skip silently.
  - `shadowdark-extras.mjs` (`25fb915`) — 3 sites in
    `executeWeaponItemMacro`, `executeSpellItemMacro`, and the
    recent-cast lookup.
  - `MysteriousCasting.mjs` (`25fb915`) — content-structure gate
    extended to recognize SD 4.x markers (`.dice-roll` + `rollConfig`)
    instead of failing closed when the legacy `.chat-card` / `.item-card`
    containers aren't present; damage feature-detect uses
    `readSdDamageRoll`.
- **10 `.chat-card` DOM lookups** migrated to `resolveCardContext`:
  - `CombatSettingsSD.mjs` (`ee7d266`) — 5 sites including the
    `hasWeaponCard` feature detect (now also recognizes the new
    `rollConfig` flag) and three visual-hide ops guarded so they
    no-op safely on SD 4.x messages.
  - `shadowdark-extras.mjs` (`25fb915`) — 3 sites.
  - `FocusSpellTrackerSD.mjs` (`a2e0bf7`) — 2 sites including a full
    rewrite of the wand-use tracking lookup at L2847.

### Fixed — SD 4.x data model migration

- **`actor.system.bonuses` removed in SD 4.x** — migrated reads
  (`05ea30e`):
  - `actor.system.bonuses.spellcastingCheckBonus` →
    `actor.system.spellcasting.bonus` at `shadowdark-extras.mjs:15699`
    and `:15854`.
  - Generic `actor.system.bonuses` read at `:14254` updated for
    new sub-bonus paths.
  - `TomSD.mjs:52` HP read switched from `system.hp.value` to
    `system.attributes.hp.value`.
- **`CONFIG.SHADOWDARK.EFFECT_ASK_INPUT` is gone** — the two
  `.push()` calls at `shadowdark-extras.mjs:17941-17942` and
  `:17962-17966` were silent no-ops on v4. Removed (`05ea30e`).
  SD 4.x handles REPLACEME placeholders without external registration.
- **17 predefined Active Effect entries renamed** to v4 paths
  (`d848303`). Disadvantage entries map to the SAME `.advantage.*` path
  as their advantage counterpart but with `value: -1` — SD's
  `applyAdvantage(formula, adv)` takes a signed integer (positive →
  2d20kh, negative → 2d20kl). Mapping table:
  - `abilityAdvantage<Ability>` →
    `system.roll.stat.advantage.<ability>` (value +1)
  - `abilityDisadvantage<Ability>` →
    `system.roll.stat.advantage.<ability>` (value -1)
  - `meleeAdvantage` → `system.roll.melee.advantage.all`
  - `rangedAdvantage` → `system.roll.ranged.advantage.all`
  - `spellAdvantageAll` → `system.roll.spell.advantage.all`
  - `spellDisadvantageAll` →
    `system.roll.spell.advantage.all` (value -1)
  - `spellDisadvantage` →
    `system.roll.spell.advantage.REPLACEME` (value -1)
  - The remaining 7 entries (`meleeDamageDice`, `rangedDamageDice`,
    `freyasOmen`, `macroExecute`, `silenced`, `glassbones`,
    `invisibility`) target SDX module flags — already v4-safe.

### Fixed — Foundry v14 template hardening

- **`MeasuredTemplate` setFlag is silently dropped after creation**
  in v14 (`5185106`). All SDX template flags
  (`templateEffects`, `templateExpiry`, etc.) must be written at
  create time. `SDX.templates.place()` now accepts a `templateFlags`
  option that gets merged into the document data before
  `createEmbeddedDocuments`. Fireball templates now expire as
  configured instead of lingering forever.
- **Template expiry off-by-one** (`5977927`) — a spell cast in
  round 1 with `duration: 1` was being marked to expire at the start
  of round 3 instead of round 2. Calculation switched from
  `currentRound + expiryRounds` to `currentRound + expiryRounds - 1`.

### Fixed — SD 4.x combat regressions

- **Actors not marked defeated on HP→0** (`01a0008`) — SD 4.x's
  `ActorSD._onUpdate` only animates the HP change; it no longer calls
  `_setDefeated()`. Added an `updateActor` hook that watches for
  `system.attributes.hp.value` going to 0 and invokes
  `actor._setDefeated()` explicitly. Player characters get prone +
  unconscious per SD design; NPCs get the dead status.
- **Chat-card "Apply Condition" double-apply** (`3e65f27`, task #7) —
  the auto-apply on first render was firing the button click, then
  any re-render (scroll, tab-switch, settings change) rebuilt the
  button with a fresh `applying` data state, letting a manual click
  fire the handler again. Persistent message-flag guard described in
  the "Added" section blocks the second apply.
- **Chat-card "Apply Damage" silent double-apply** (`3e65f27`,
  task #8) — same root cause, same fix. The `setTimeout` that
  re-enabled the button 2 seconds after success was the actual
  re-entry path; that path now only re-enables when no damage was
  applied (so the user can fix targets and retry).

### Changed

- `SDX.templates.place()` signature extended with optional
  `templateFlags = null` — v14 module flags written at create-time
  only. Internal callers (`placeAndTarget` in `CombatSettingsSD.mjs`)
  now pass a pre-built `sdxTemplateFlags` object so
  `templateEffects` + `templateExpiry` persist on the
  `MeasuredTemplateDocument`.
- Damage-card and effects-card buttons display "APPLIED" with a check
  icon when the message already had its corresponding apply flag set,
  instead of always rendering "APPLY DAMAGE" / "APPLY CONDITION".

### Verified

Five paths exercised programmatically against the live world via the
foundry-vtt MCP bridge after the sweep landed:

- Fireball cast — damage card injected, `autoApplied` flag set, main
  success: true.
- Longsword attack — main + damage rolls both flow through helpers.
- Sleep regression check — old casts inspected via flags only (fresh
  cast required UI interaction).
- HP→0 defeat (Druchor 1→0 HP) — prone + unconscious + combatant
  `defeated` flag applied via the new `updateActor` hook.
- AE rename — `system.roll.stat.advantage.dex` went 0→1 with
  SD-native AE structure.

### Out of scope (tracked separately)

- **Task #14** — `MeasuredTemplate` → `RegionDocument` migration
  (the original "switch templates to regions" goal from before the
  power-outage session loss). Foundry v14.361 ships
  `ApplyActiveEffectRegionBehaviorType`, `RegionDocument#hidden`,
  region-to-token attachment, and `Region#_onAnimationStateChange` —
  enough native machinery to retire most of `TemplateEffectsSD.mjs`.
  Detailed feature-mapping required before any rewrite commits.
- **Task #11** — DialogV2 default-button collision in
  `FocusSpellTrackerSD.mjs` (V2 migration follow-up).
- **Task #15** — repackage SDX advantage/disadvantage AEs as a v14
  compendium pack instead of constructing them inline. Optional
  architectural cleanup.

---

## [6.9.4] — 2026-05-15 — pin style defaults & more deprecation cleanup

Surfaced while exercising journal pins and carousing in v14.

### Fixed — Runtime correctness

- **Pin Style Editor color inputs** — `<input type="color">` requires a
  valid `#rrggbb` value and rejects empty strings with a render-time
  warning. The template references `style.symbolColor`,
  `style.iconColor`, and `style.customIconPath` but those keys weren't
  in `DEFAULT_PIN_STYLE`, so they rendered as `value=""` and broke
  `_renderHTML`. Added defaults: `iconColor: "#ffffff"`,
  `symbolColor: "#ffffff"`, `customIconPath: ""`.

### Fixed — Deprecation warnings

- **`CONST.DICE_ROLL_MODES`** (V16 removal) — `LightTrackerAppSD.mjs`
  used `CONST.DICE_ROLL_MODES.PUBLIC` to set roll mode on its
  "disable all lights" chat card. Switched to the new string value
  `"publicroll"`.
- **Legacy `-=` deletion key syntax** (V16 removal) — three call sites
  in `CarousingSD.mjs` used `flags.shadowdark-extras.-=carousingDrops`
  / `-=carousingSession` to wipe carousing state on journal updates.
  Migrated to the v14+ sentinel
  `foundry.data.operators.ForcedDeletion`:
  ```js
  { [`flags.${MODULE_ID}.carousingDrops`]: foundry.data.operators.ForcedDeletion }
  ```
  Simplified the matching watcher hook — the ForcedDeletion sentinel
  appears under the actual key, not as a `-=`-prefixed entry, so the
  parallel `flagChanges["-=..."]` checks were dropped.

---

## [6.9.3] — 2026-05-15 — more v14 deprecation cleanup

Follow-up to 6.9.2 — cleans up deprecation warnings surfaced when
actually exercising features (POI tile sort, journal pin hover,
marching-mode dialogs, hex painter preview).

### Fixed — v14/v15/v16 deprecation warnings

- **`loadTexture` global** (V15 removal) — 6 call sites in
  `HexPainterSD.mjs` migrated to `foundry.canvas.loadTexture`. Fires on
  every POI tile preview and stamp.
- **`foundry.utils.objectsEqual`** (V16 removal) — renamed to
  `foundry.utils.equals` in `JournalPinsSD.mjs` (hot path: every pin
  click and hover) and `MedkitSD.mjs`.
- **`PoiTileSortApp` migrated to ApplicationV2** — was extending V1
  `Application`. Converted defaults to `DEFAULT_OPTIONS` / `PARTS`,
  `getData` → `_prepareContext`, `activateListeners` → `_onRender`,
  `this.element[0]` → `this.element` (HTMLElement, not jQuery).
- **`MarchingModeSD.mjs` three V1 `Dialog`s migrated to `DialogV2`**:
  - `showLeaderDialog` (set party leader)
  - `showMovementModeDialog` (free/marching toggle with clickable
    option boxes)
  - SDX Pins menu (add pin / pin list)
  Button callbacks now use `(event, button, dialog)` signature; form
  values read via `button.form.elements.<name>.value`; the
  movement-mode option click wiring runs after `dialog.render(...).then(...)`.

### Fixed — Runtime correctness

- **GSAP PixiPlugin now registered** at JournalPinsSD module load.
  Without registration, GSAP warned `Invalid property pixi set to
  {brightness, hue}` on every pin hover/leave and silently no-op'd the
  filter tweens. PixiPlugin was already bundled in 6.9.2 but never
  initialized — pin brightness/hue effects are now actually visible.

### Known remaining

- ~25 more V1 `new Dialog(...)` call sites across the codebase
  (Party sheet, Combat settings, Trade window, etc.). V16 removal —
  not urgent; will migrate opportunistically.
- Third-party warnings unchanged from 6.9.2 (PixiJS, SD system V1
  Apps, TokenMagic 0.8.1, obs-utils manifest).

---

## [6.9.2] — 2026-05-15 — v14 polish & follow-up fixes

Follow-up release that cleans up issues surfaced after 6.9.1.

### Fixed — Runtime correctness

- **Audit cleanup**: removed three dead-code prototype patches targeting
  ActorSD methods that no longer exist in SD 4.x (`buildWeaponDisplay`
  ×2, `getExtraDamageDiceForWeapon`). They were silently no-op'ing
  behind guards; deleted ~190 lines of unreachable code.
- **`applyDamage` socket call fixed**: an old call site invoked
  `executeAsGM("applyDamage", tokenId, damage, actorName)` against a
  handler name that was never registered. Routed through the existing
  `applyTokenDamage` handler with the proper `{ tokenId, damage,
  actorName }` shape so player damage-application actually reaches
  the GM in multiplayer.
- **Freya's Omen reroll button migrated** to v14's
  `renderChatMessageHTML` hook. The previous chat-hook migration
  pass missed this one; vanilla DOM rewrite of the jQuery-based
  handler.
- **jQuery method calls on HTMLElement** fixed in three more chat
  hook handlers that the v14 hook-name migration left half-finished:
  - `shadowdark-extras.mjs` weapon-macro chat trigger — vanilla DOM
    rewrite of `html.find('.chat-card').data()`.
  - `CombatSettingsSD.mjs` `injectDamageCard` — re-wrap with `$()` at
    function entry so the existing 30+ jQuery calls inside keep
    working (pragmatic minimal-change fix vs rewriting them all).
  - `FocusSpellTrackerSD.mjs` `handleWandUsesTracking` — vanilla DOM
    rewrite of chat-card lookup.

### Fixed — Console noise

- **Restored GSAP + PixiPlugin** (`greensock/dist/gsap.min.js` and
  `PixiPlugin.min.js`, version 3.12.5). An earlier "GSAP cleanup"
  commit removed the bundled library but left five `gsap.*` call
  sites in `JournalPinsSD.mjs` (ripple, scale, brightness tweens) —
  every journal pin click threw `ReferenceError: gsap is not
  defined`.
- **Migrated 12 v13-deprecated global namespaces** that fire
  per-boot deprecation warnings and will hard-break in Foundry v15:
  - `Actors` / `Items` (sheet registrations) →
    `foundry.documents.collections.Actors` / `.Items`
  - `WallsLayer` / `Wall` (libWrapper paths in WallContextMenuSD) →
    `foundry.canvas.layers.WallsLayer` / `foundry.canvas.placeables.Wall`
  - `FilePicker` (HexPainter custom tile loading) →
    `foundry.applications.apps.FilePicker.implementation`
- **Three SDX-emitted info-level warnings downgraded** to
  `console.log`: TomSocketHandler init message and HexPainter's
  graceful-fallback messages when FilePicker permission isn't
  available during early boot.
- **HexPainter custom tile loaders now early-return for non-GMs**.
  FilePicker.browse requires GM permission; non-GMs were previously
  hitting a try/catch fallback that produced two warnings each load.

### Cleanup

- Removed stale `// TODO: Update this if ItemSD.prototype.rollItem
  signature changed in 4.x` comment after verifying the signature
  matches SD 4.x's `async rollItem(parts, data, options={})`.

### Known remaining

Boot console will still show ~10 warnings, all third-party:
- PixiJS DisplacementFilter deprecation (library internal)
- Shadowdark system's own V1 Application warnings (LightSourceTrackerSD,
  EffectPanelSD) and ActiveEffect mode-vs-type deprecations
- TokenMagic 0.8.1's `autoTemplateSettings` regression
- obs-utils manifest `manifestPlusVersion` key warning

Zero SDX-attributed warnings on a fresh world load.

---

## [6.9.1] — 2026-05-15 — Foundry v14 / Shadowdark 4.0.x compatibility

This series of changes brings the module forward from its last upstream release
(6.90, verified Foundry 13 / Shadowdark 3.x) to run on Foundry 14.361 and
Shadowdark 4.0.4. Upstream `gmdima/shadowdark-extras` appears unmaintained, so
this fork carries the migration.

### Fixed — Boot & init blockers

- **`canUseMagicItems` patch** — retargeted from removed `ActorSD.prototype`
  method to the `PlayerSD` data-model getter. Replaced libWrapper (which lacks
  clean cross-version getter support) with a direct property-descriptor
  override.
- **`buildNpcAttackDisplays` / `buildNpcSpecialDisplays`** — retargeted from
  `ActorSD.prototype` to the `NpcSD` data model. Inside the wrapped method
  `this` is now the data model; the actor is reached via `this.parent`.
- **`setupWandUsesBlocker`** — retargeted the `castSpell` wrap to both
  `PlayerSD` and `NpcSD` data models; handles UUID-or-id first arg.
- **`buildWeaponDisplay`** — removed in Shadowdark 4.x; the patch now skips
  cleanly behind a presence guard.
- **`TraySD.getPartyTokens` item-piles guard** — Foundry v14 now throws when
  `getFlag` is called against an inactive module's scope. Added an
  `item-piles` module-active check before reading the flag.
- **`CONFIG.SHADOWDARK.EFFECT_ASK_INPUT` guard** — removed in SD 4.x; SDX's
  spell-disadvantage wiring previously crashed init with `Cannot read
  properties of undefined (reading 'includes')`. Guarded with
  `Array.isArray()`.
- **Three silent ESM syntax errors** in a checkpoint commit broke init for
  the whole module without producing any console error (Foundry's ESM loader
  swallows parse failures). Fixed:
  - Duplicate inline import of `getPromptableHitBonuses` / `getPromptableDamageBonuses`.
  - Orphan `});` from a deleted `Hooks.once("ready", () => {` wrapper.
  - `await` inside a non-async arrow function in the itemacro migration hook.
- **`setupRollConfigPatches` timing fix** — `Hooks.once("ready", …)` was
  registered from inside an outer `ready` callback that had already fired, so
  the inner wrap never ran. Switched to direct iteration since the registration
  point is already past `ready`.
- **`generateDungeon` missing `gridSize` local** — function referenced bare
  `gridSize` in 20+ places (configureScene, fitToContent, scene padding,
  renderFloor/Walls/Doors helper calls, stairs, clutter) but never declared
  it. Added `const gridSize = GRID_SIZE;` at function entry plus the missing
  `const GRID_SIZE = 100;` module-level declaration.

### Fixed — Runtime correctness

- **Chat card `_renderChatMessage` monkeypatch** — removed. SD 4.x renamed
  `type` → `style` on chat data; SDX's patch was overriding the new renderer
  with broken legacy code that omitted the field entirely.
- **`ArmorAEPatchSD` simplification** — SD 4.x natively suppresses Active
  Effects for stashed and unequipped items. SDX's patch is no longer needed
  for those cases; trimmed to keep only the unidentified-item suppression
  (still SDX-specific) and delegates the rest to SD's native getter.
- **Rolling logic migration** — `rollAttack`, `rollAbility`, advantage /
  disadvantage prototype patches were dead code in SD 4.x (methods removed or
  relocated). Migrated to wrap each actor's `actor.system.rollConfigGenerators`
  on instance creation (with backfill on `ready` for existing actors), and
  inject promptable bonuses via a `renderRollDialogSD` hook compatible with
  ApplicationV2.
- **Roll-config wrap targets the instance, not the prototype** — `rollConfigGenerators`
  is declared as a class instance field in SD 4.x, so prototype-targeted patches
  early-returned silently. Wrap each actor's generators per-instance.
- **Weapon animation button now injects** — SD 4.x ships a native `tab-bonuses`
  on weapon sheets, which made SDX's `injectWeaponBonusTab` short-circuit
  before reaching `injectWeaponAnimationButton`. When a native bonuses tab is
  detected, still inject the animation button, then bail out of the SDX
  bonus-content injection.
- **Dungeon tile rendering offset** — Foundry v14 changed the default tile
  texture anchor to `(0.5, 0.5)` = center. Tiles created without an explicit
  anchor rendered half a cell up-left of their document position; the wall
  builder placed walls correctly, producing the visible "tiles shifted
  up-left" symptom on every painted/generated dungeon. Painter and generator
  now set `texture.anchorX: 0, texture.anchorY: 0` on every tile (floors,
  stairs, clutter, probes).
- **Tray toggle button chevron** — direction now updates with collapsed /
  expanded state. The panel was sliding off-screen correctly; only the
  visual cue was stuck, which read as "tray won't close."

### Changed — Dependencies

- **`itemacro` decoupled from runtime path.** The module previously hard-
  required `itemacro` for every spell / scroll / wand / potion / class-ability
  trigger macro: gated each execution on `game.modules.get("itemacro")?.active`
  and called `item.executeMacro()` (an itemacro prototype injection). With
  itemacro uninstalled (its v14 status is uncertain), every trigger macro
  silently no-op'd. Native executor `executeItemMacro(item, scope)` now
  handles execution; reads `flags.shadowdark-extras.macroCommand` first with
  a fallback read of legacy `flags.itemacro.macro.command` for unmigrated
  worlds. One-time data migration runs on first `ready` after upgrade.
  `itemacro` removed from `module.json` `requires`.
- **`autoanimations` added to `recommends`** in `module.json`. SDX's
  `AutoAnimationsSD` only filters AA's animations (suppresses on failed
  rolls); it doesn't generate them. Without AA installed, attack/spell
  animations don't fire — and the previous manifest never declared the
  relationship.
- **`module.json` compatibility** — `verified: "14"`, system
  `verified: "4.0.4"`.

### Known remaining work

- The wider feature surface inside `executeSpellItemMacro`-style call sites
  still exposes the rich legacy scope (`target`, `targets`, `isSuccess`,
  etc.) to macro authors. Preserved for back-compat with existing user
  macros. Future macros can use the simpler `(actor, token, item, scope)`
  shape the native executor exposes.
- `WeaponBonusConfig.mjs` still references `game.modules.get("itemacro")?.active`
  for the weapon-macro UI hint. Cosmetic only — runtime works without
  itemacro.
- Pre-existing socket handler `executeSpellItemMacroAsGM` is called but
  never registered (line 18807). Run-as-GM for spell macros has never worked
  on this module; only matters in multiplayer.
