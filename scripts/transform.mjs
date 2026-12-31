/**
 * Forlorne's "Transform". The official Faun Form and Dragon Form adversaries of Hope & Fear carry a
 * Transform feature whose system "transform" action swaps the token to the other form. On top of that
 * this module grows or shrinks her token around its center and announces the change in chat
 * (the "transform" setting).
 * `transform()` (the module API) swaps the forms without the feature, keeping her marked HP, Stress and
 * conditions; it also serves Forlorne actors imported from this module's retired adversaries compendium.
 */
import { ADVERSARY, L, MODULE_ID } from './constants.mjs';
import { handle, request } from './relay.mjs';

const FORMS = ['faun', 'dragon'];
const enabled = () => game.settings.get(MODULE_ID, 'transform');

/** The world actor behind an actor (a token's synthetic actor answers for its base actor). */
const baseOf = actor => (actor?.isToken ? (actor.token?.baseActor ?? actor) : actor);

/** "faun" or "dragon" for one of Forlorne's forms, else undefined. */
export function formOf(actor) {
    const base = baseOf(actor);
    if (!base) return undefined;
    const legacy = base.getFlag?.(MODULE_ID, 'form');
    if (FORMS.includes(legacy)) return legacy;
    const source = base._stats?.compendiumSource ?? base.uuid;
    return FORMS.find(f => ADVERSARY[f] === source);
}

/** Forlorne's framework actor (Hope & Fear's "Forlorne Lykona"), whose Transform picks either form. */
const isFramework = actor => baseOf(actor)?._stats?.compendiumSource === ADVERSARY.forlorne;

/** The world actor for a form: one already in the world, else imported from Hope & Fear. */
async function formActor(form, { legacy = false } = {}) {
    const uuid = ADVERSARY[form];
    const official = game.actors.filter(a => a._stats.compendiumSource === uuid);
    const older = game.actors.filter(a => a.getFlag(MODULE_ID, 'form') === form);
    const existing = legacy ? (older[0] ?? official[0]) : (official.find(a => !a.prototypeToken.actorLink) ?? official[0] ?? older[0]);
    if (existing) return existing;
    const source = await fromUuid(uuid);
    if (!source) throw new Error(L('Transform.Missing'));
    return game.actors.importFromCompendium(source.compendium, source.id, {}, { renderSheet: false });
}

handle('transform', async ({ tokenUuid }) => {
    const token = await fromUuid(tokenUuid);
    const actor = token?.actor;
    const form = formOf(actor) ?? (isFramework(actor) ? 'framework' : null);
    if (!form) throw new Error(L('Transform.NotForlorne'));
    const next = form === 'faun' ? 'dragon' : 'faun';
    const target = await formActor(next, { legacy: !!baseOf(actor).getFlag(MODULE_ID, 'form') });

    const hp = actor.system.resources.hitPoints.value;
    const stress = actor.system.resources.stress.value;
    const conditions = actor.effects.filter(e => e.statuses.size && !e.origin).map(e => e.toObject());
    const proto = target.prototypeToken;
    const sizes = game.system.settings?.homebrew?.tokenSizes;
    const size = (target.system.metadata?.usesSize && sizes?.[target.system.size]) || proto.width;

    const { name, texture, ring } = proto.toObject();
    const update = { actorId: target.id, name, texture, ring, width: size, height: size };
    Object.assign(update, recentre(token.parent, { width: size, height: size }, token) ?? {});
    if (!token.actorLink) {
        // Start from the new form's own sheet: drop whatever the old form's token had changed.
        update.delta = { name: null, img: null, items: null, effects: null, system: {} };
    }
    await token.update(update, { diff: false, recursive: true, [MODULE_ID]: { transform: next } });

    const now = token.actor;
    await now.update({
        'system.resources.hitPoints.value': Math.min(hp, now.system.resources.hitPoints.max),
        'system.resources.stress.value': Math.min(stress, now.system.resources.stress.max)
    });
    const have = new Set(now.effects.contents.flatMap(e => [...e.statuses]));
    const carry = conditions.filter(c => !c.statuses.some(s => have.has(s)));
    if (carry.length) await now.createEmbeddedDocuments('ActiveEffect', carry);
    return { from: form, to: next, name: now.name };
});

/** Transform the given token (or Forlorne's controlled token), without spending the Stress of the feature. */
export async function transform(token = canvas.tokens?.controlled[0]?.document) {
    const doc = token?.document ?? token;
    if (!doc) {
        ui.notifications.warn(L('Transform.SelectToken'));
        return null;
    }
    return request('transform', { tokenUuid: doc.uuid });
}

/** The token of the actor that used an action. */
function tokenOf(actor) {
    return actor?.isToken ? actor.token : actor?.getActiveTokens(false, true)[0];
}

/** Where a form's token stood before a system Transform action swaps it, by token id. */
const pending = new Map();

/** Where a token of the given new size goes to keep the center it had before the swap. */
function recentre(scene, size, before) {
    if (size.width === before.width && size.height === before.height) return null;
    const grid = scene?.grid?.size ?? canvas.grid?.size ?? 100;
    return {
        x: Math.round(before.x + ((before.width - size.width) * grid) / 2),
        y: Math.round(before.y + ((before.height - size.height) * grid) / 2)
    };
}

/**
 * Pay a transform action's cost before the swap. Daggerheart (2.14 and 2.15) swaps the token's actor
 * first and spends the cost afterwards, on the actor that started the action: an unlinked token's old actor is
 * gone by then ("The key … does not exist in the Collection") and the Stress is never marked; a linked one
 * would be charged on the form it left. Paying first charges the form that transforms, as the feature reads.
 * Only actions with a cost or limited uses are touched, and only when the swap will happen (the same
 * checks the system makes before it swaps), so nothing is paid for a transform that is refused. The
 * system skips its own payment once `resourcesSpent` is set, so a fixed system never charges twice.
 * Turns itself off from system FIXED_IN on.
 */
const FIXED_IN = '2.16.0';
export function payTransformCostFirst() {
    // Expected to be fixed in the system from 2.16.0: from there on, leave its order alone.
    if (!foundry.utils.isNewerVersion(FIXED_IN, game.system.version)) return;
    const Field = game.system.api?.fields?.ActionFields?.TransformField;
    if (!Field?.execute || Field.execute._dhWeredragon) return;
    const execute = Field.execute;
    const patched = async function (config) {
        const paysSomething = config?.costs?.length || config?.uses?.enabled;
        if (paysSomething && !config.flags?.resourcesSpent && !config.skips?.resources && (await willSwap(this))) {
            await config.spendResources();
        }
        return execute.call(this, config);
    };
    patched._dhWeredragon = true;
    Field.execute = patched;
}

/** The checks the system's transform makes before swapping (it refuses with a warning otherwise). */
async function willSwap(action) {
    if (!action.transform?.actorUUID || !canvas.scene) return false;
    if (!(await foundry.utils.fromUuid(action.transform.actorUUID))) return false;
    const actor = action.actor;
    if (actor.token) return true;
    const active = actor.getActiveTokens(false, true);
    const controlled = canvas.tokens.controlled.filter(t => t.actor?.uuid === actor.uuid);
    return active.length === 1 || controlled.length === 1;
}

export function registerTransform() {
    // The official Transform feature: the system swaps the token (without hooks before the update), so
    // note where it stands now and set it right once the swap is done.
    Hooks.on('daggerheart.preUseAction', action => {
        if (action?.type !== 'transform' || !(formOf(action.actor) || isFramework(action.actor))) return;
        const token = tokenOf(action.actor);
        if (token) pending.set(token.id, { x: token.x, y: token.y, width: token.width, height: token.height, time: Date.now() });
    });
    Hooks.on('updateToken', (token, changes, options, userId) => {
        if (userId !== game.user.id || !('actorId' in changes)) return;
        const own = options[MODULE_ID]?.transform;
        const before = pending.get(token.id);
        pending.delete(token.id);
        const to = formOf(token.actor);
        if (!to || !enabled() || (!own && !(before && Date.now() - before.time < 60000))) return;
        // The document may not show the new size yet while the update is still being applied.
        const size = { width: changes.width ?? token.width, height: changes.height ?? token.height };
        const move = own ? null : recentre(token.parent, size, before);
        if (move) token.update(move);
        ChatMessage.create({
            speaker: ChatMessage.getSpeaker({ token }),
            content: `<div class="dh-weredragon-chat transform ${to}"><p>${L(`Transform.To.${to}`)}</p></div>`
        });
    });

    // The Transform feature of Forlorne actors from this module's retired compendium has no system
    // "transform" action: swap the token here.
    Hooks.on('daggerheart.postUseAction', action => {
        if (!enabled() || !action?.item?.getFlag?.(MODULE_ID, 'transform')) return;
        const token = tokenOf(action.actor);
        if (!token) {
            ui.notifications.warn(L('Transform.NoToken'));
            return;
        }
        transform(token).catch(err => ui.notifications.error(err.message));
    });
}
