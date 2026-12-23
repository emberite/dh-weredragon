/**
 * The official Reign of the Weredragon documents of Hope & Fear (0.1.1 and later): Forlorne and the weredrake
 * from its "adversaries" compendium, Lady Lavender's Longsword and the Zoetrope of the Bright Bacchanal from its
 * "campaign-frame-items" compendium. This module gives them the book art over their generic art, gives the two
 * Keys to Victory their curse-breaking action, and redirects the UUIDs of its own retired copies to them.
 */
import { ADVERSARY, ART, HF_ADVERSARIES, HF_ID, HF_ITEMS, KEY_ITEM, L, MODULE_ID, RETIRED_UUIDS } from './constants.mjs';

/** Book art for each official actor. */
const ACTOR_ART = {
    [ADVERSARY.forlorne]: ART.faun,
    [ADVERSARY.faun]: ART.faun,
    [ADVERSARY.dragon]: ART.dragon,
    [ADVERSARY.weredrake]: ART.weredrake
};

/** Book art for each official item. */
const ITEM_ART = {
    [KEY_ITEM.longsword]: ART.sword,
    [KEY_ITEM.zoetrope]: ART.zoetrope
};

/** The generic art the official items ship with: world copies that still have it get the book art. */
const ITEM_GENERIC = {
    [KEY_ITEM.longsword]: 'icons/weapons/swords/sword-guard-flanged-purple.webp',
    [KEY_ITEM.zoetrope]: 'icons/magic/nature/cornucopia-orange.webp'
};

/** Core's generic adversary art, which the official actors ship with. */
const ACTOR_GENERIC = 'modules/daggerheart-core/assets/';

/**
 * The curse-breaking action each official Key to Victory gets (the official items have no action for it).
 * Same action ids as this module's own items used to have, so curses.mjs treats old and new copies alike.
 */
const BREAKERS = {
    [KEY_ITEM.longsword]: { id: 'dhwdCurseBreaker', name: 'Breaker.Longsword', img: ART.sword, range: 'melee' },
    [KEY_ITEM.zoetrope]: { id: 'dhwdZoetropeTurn', name: 'Breaker.Zoetrope', img: 'icons/magic/light/light-candles-lit-white.webp', range: 'close' }
};

/**
 * Links and compendium sources that point at this module's retired adversaries and items open the official
 * documents instead. Runs in "init": Foundry reads the redirects after "setup".
 */
export function registerRedirects() {
    Object.assign(CONFIG.compendium.uuidRedirects, RETIRED_UUIDS);
}

/** The world's "Compendium Art" choices for Hope & Fear. */
function artChoices() {
    const stored = game.settings.get('core', game.compendiumArt.SETTING)?.[HF_ID] ?? {};
    return { portraits: stored.portraits ?? true, tokens: stored.tokens ?? true, items: stored.items ?? true };
}

const tokenArt = src => ({ texture: { src, fit: 'contain' }, ring: { enabled: false } });

/**
 * Give the official documents the book art: portrait and token for the actors, image for the items. Hope & Fear's
 * own art mapping only covers the system's compendiums, and a mapping flag of ours would lose to it by package
 * order, so the art goes straight into Foundry's compendium art table. It follows the world's "Compendium Art"
 * choices for Hope & Fear.
 */
export function applyOfficialArt() {
    const { portraits, tokens, items } = artChoices();
    const art = [];
    if (game.packs.get(HF_ADVERSARIES) && (portraits || tokens)) {
        for (const [uuid, src] of Object.entries(ACTOR_ART)) {
            const info = {};
            if (portraits) info.img = info.actor = src;
            if (tokens) info.token = tokenArt(src);
            art.push([uuid, info]);
        }
    }
    if (game.packs.get(HF_ITEMS) && items) {
        for (const [uuid, src] of Object.entries(ITEM_ART)) art.push([uuid, { img: src }]);
    }
    for (const [uuid, info] of art) {
        const entry = fromUuidSync(uuid);
        if (!entry) continue;
        if (info.img) entry.img = info.img;
        game.compendiumArt.set(uuid, Object.assign(game.compendiumArt.get(uuid) ?? {}, info));
    }
}

/** The curse-breaking action and flag for an official Key to Victory, as update data. */
function breakerData(breaker) {
    return {
        [`system.actions.${breaker.id}`]: {
            _id: breaker.id,
            type: 'effect',
            systemPath: 'actions',
            name: L(breaker.name),
            img: breaker.img,
            description: '',
            chatDisplay: true,
            actionType: 'action',
            cost: [],
            uses: { value: null, max: '', recovery: null, consumeOnSuccess: false },
            target: { type: 'any', amount: null },
            effects: [],
            range: breaker.range,
            areas: [],
            baseAction: false,
            originItem: { type: 'itemCollection' },
            triggers: []
        },
        [`flags.${MODULE_ID}.curseBreaker`]: { action: breaker.id }
    };
}

const breakerOf = item => BREAKERS[item._stats?.compendiumSource];

/** Copies of the official Longsword and Zoetrope get their curse-breaking action as they are created. */
export function registerOfficialItems() {
    Hooks.on('preCreateItem', item => {
        const breaker = breakerOf(item);
        if (breaker && !item.getFlag(MODULE_ID, 'curseBreaker')) item.updateSource(breakerData(breaker));
    });
}

/**
 * World copies made before this module was active (or before this version): give the official actors and items
 * the book art if they still have the generic art (art someone chose is left alone), and the Longsword and the
 * Zoetrope their curse-breaking action. Characters' items count; unlinked tokens' own changes don't.
 */
export async function refreshWorldCopies() {
    if (!game.users.activeGM?.isSelf) return;
    const { portraits, tokens, items: itemArt } = artChoices();
    const actorUpdates = [];
    for (const actor of game.actors) {
        const src = ACTOR_ART[actor._stats.compendiumSource];
        if (!src) continue;
        const update = {};
        if (portraits && actor.img?.startsWith(ACTOR_GENERIC)) update.img = src;
        if (tokens && actor.prototypeToken.texture.src?.startsWith(ACTOR_GENERIC)) update.prototypeToken = tokenArt(src);
        if (Object.keys(update).length) actorUpdates.push({ _id: actor.id, ...update });
    }
    if (actorUpdates.length) await Actor.implementation.updateDocuments(actorUpdates);

    const itemUpdate = item => {
        const source = item._stats.compendiumSource;
        const update = {};
        if (itemArt && ITEM_ART[source] && item.img === ITEM_GENERIC[source]) update.img = ITEM_ART[source];
        const breaker = BREAKERS[source];
        if (breaker && !item.getFlag(MODULE_ID, 'curseBreaker')) Object.assign(update, breakerData(breaker));
        return Object.keys(update).length ? { _id: item.id, ...update } : null;
    };
    const worldItems = game.items.map(itemUpdate).filter(Boolean);
    if (worldItems.length) await Item.implementation.updateDocuments(worldItems);
    for (const actor of game.actors) {
        const embedded = actor.items.map(itemUpdate).filter(Boolean);
        if (embedded.length) await actor.updateEmbeddedDocuments('Item', embedded);
    }
}

/** Warn the GM when the installed Hope & Fear is too old to have the adversaries and items compendiums. */
export function checkOfficialPacks() {
    if (!game.user.isGM || !game.modules.get(HF_ID)?.active) return;
    if (!game.packs.get(HF_ADVERSARIES) || !game.packs.get(HF_ITEMS)) ui.notifications.warn(L('Notify.NoAdversaries'), { permanent: true });
}
