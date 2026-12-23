#!/usr/bin/env node
/**
 * Dev tool (not loaded by the module): builds data/packs.mjs into Daggerheart system documents,
 * writes them as JSON to src/<pack>/ and compiles them into the LevelDB compendiums in packs/.
 *
 *   npm run build
 *
 * Document ids are derived from names, so rebuilding keeps every UUID stable.
 * The adversaries are Hope & Fear's own (daggerheart-hope-and-fear.adversaries), not built here.
 */
import { createHash } from 'node:crypto';
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compilePack } from '@foundryvtt/foundryvtt-cli';
import { CURSES, ITEMS, META } from '../data/packs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STATS = { coreVersion: '14.370', systemId: 'daggerheart', systemVersion: '2.12.7', createdTime: null, modifiedTime: null, lastModifiedBy: null, compendiumSource: null, duplicateSource: null };
const ALNUM = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/** Stable 16-character id from a seed. */
function sid(...seed) {
    const hash = createHash('sha256').update(seed.join('/')).digest();
    return Array.from(hash.subarray(0, 16), b => ALNUM[b % ALNUM.length]).join('');
}

const attribution = () => ({ source: META.SOURCE, page: null, artist: '' });

function baseAction(id, name, img, extra = {}) {
    return {
        _id: id,
        type: 'effect',
        systemPath: 'actions',
        name,
        img,
        description: '',
        chatDisplay: true,
        actionType: 'action',
        cost: [],
        uses: { value: null, max: '', recovery: null, consumeOnSuccess: false },
        target: { type: 'any', amount: null },
        effects: [],
        range: '',
        areas: [],
        baseAction: false,
        originItem: { type: 'itemCollection' },
        triggers: [],
        ...extra
    };
}

function effectDoc(id, { name, img, statuses = [], changes = [], transfer = false, description = '' }, key) {
    return {
        _id: id,
        name,
        img,
        type: 'base',
        transfer,
        disabled: false,
        statuses,
        description,
        tint: '#ffffff',
        showIcon: 1,
        sort: 0,
        flags: {},
        system: { changes, duration: { description: '' }, rangeDependence: null, stacking: null, targetDispositions: [], conditionals: [] },
        duration: { value: null, units: 'seconds', expiry: null, expired: false },
        start: null,
        folder: null,
        _stats: STATS,
        _key: key
    };
}

/* ------------------------------------------------------------------ */
/*  Items and curses                                                  */
/* ------------------------------------------------------------------ */

function breakerAction(item) {
    const b = item.breaker;
    return baseAction(b.id, b.name, b.img, { range: b.range ?? 'melee', target: { type: 'any', amount: null } });
}

function itemDoc(def) {
    const id = def._id;
    const actions = def.breaker ? { [def.breaker.id]: breakerAction(def) } : {};
    const flags = def.breaker ? { [META.MOD]: { curseBreaker: { action: def.breaker.id } } } : {};
    const base = {
        _id: id,
        name: def.name,
        type: def.type,
        img: def.img,
        effects: [],
        folder: null,
        sort: 0,
        ownership: { default: 0 },
        flags,
        _stats: STATS,
        _key: `!items!${id}`
    };
    if (def.type === 'loot') {
        base.system = { description: def.description, quantity: 1, actions, attribution: attribution(), gmNotes: '' };
        return base;
    }
    base.system = {
        description: def.description,
        actions,
        tier: def.tier,
        equipped: false,
        secondary: false,
        burden: def.burden,
        attack: {
            name: 'Attack',
            img: 'icons/skills/melee/blood-slash-foam-red.webp',
            _id: sid(id, 'attack'),
            baseAction: true,
            systemPath: 'attack',
            type: 'attack',
            range: def.range,
            target: { type: 'any', amount: 1 },
            roll: {
                trait: def.trait,
                type: 'attack',
                difficulty: null,
                bonus: null,
                advState: 'neutral',
                diceRolling: { multiplier: 'prof', flatMultiplier: 1, dice: 'd6', compare: null, treshold: null },
                useDefault: false
            },
            damage: {
                main: {
                    value: { dice: def.damage.dice, bonus: def.damage.bonus, multiplier: 'prof', flatMultiplier: 1, custom: { enabled: false, formula: '' } },
                    type: [def.damage.type],
                    applyTo: 'hitPoints',
                    resultBased: false,
                    valueAlt: { multiplier: 'prof', flatMultiplier: 1, dice: 'd6', bonus: null, custom: { enabled: false, formula: '' } },
                    base: false,
                    includeBase: false,
                    direct: false,
                    fullRestore: false,
                    itemId: null
                },
                resources: {}
            },
            description: '',
            chatDisplay: false,
            actionType: 'action',
            cost: [],
            uses: { value: null, max: null, recovery: null, consumeOnSuccess: false },
            effects: [],
            save: { trait: null, difficulty: null, damageMod: 'none' },
            originItem: { type: 'itemCollection' },
            triggers: [],
            areas: []
        },
        rules: { attack: { roll: { trait: null } } },
        attribution: attribution(),
        gmNotes: '',
        resource: null,
        quantity: 1,
        itemFeatures: {}
    };
    return base;
}

function curseDoc(def) {
    const id = def._id;
    const effectId = sid(id, 'effect');
    return {
        _id: id,
        name: def.name,
        type: 'feature',
        img: def.img,
        system: { description: def.description, featureForm: 'passive', actions: {}, resource: null, attribution: attribution(), gmNotes: '', granter: null, actorResources: [] },
        effects: [
            {
                ...effectDoc(effectId, { name: def.name, img: def.img, statuses: def.statuses, changes: def.changes, transfer: true }),
                _key: `!items.effects!${id}.${effectId}`
            }
        ],
        folder: null,
        sort: 0,
        ownership: { default: 0 },
        flags: { [META.MOD]: { curse: def.status } },
        _stats: STATS,
        _key: `!items!${id}`
    };
}

/* ------------------------------------------------------------------ */
/*  Write and compile                                                 */
/* ------------------------------------------------------------------ */

const fileName = doc => `${doc.name.replace(/[^\p{L}\p{N}]+/gu, '_').replace(/^_|_$/g, '')}_${doc._id}.json`;

async function writePack(name, docs) {
    const src = path.join(ROOT, 'src', name);
    await rm(src, { recursive: true, force: true });
    await mkdir(src, { recursive: true });
    for (const doc of docs) await writeFile(path.join(src, fileName(doc)), `${JSON.stringify(doc, null, 2)}\n`);
    const dest = path.join(ROOT, 'packs', name);
    await rm(dest, { recursive: true, force: true });
    await compilePack(src, dest, { log: false });
    const files = await readdir(dest);
    console.log(`${name}: ${docs.length} documents → packs/${name} (${files.length} files)`);
}

await writePack('weredragon-items', ITEMS.map(itemDoc));
await writePack('weredragon-curses', CURSES.map(curseDoc));
