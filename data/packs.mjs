/**
 * Compendium content of the Reign of the Weredragon campaign frame (Hope & Fear, chapter 4).
 * Source for tools/build-packs.mjs, which turns it into Daggerheart system documents.
 * Forlorne Lykona, the weredrake, Lady Lavender’s Longsword and the Zoetrope of the Bright Bacchanal come from
 * Hope & Fear’s own compendiums (adversaries, campaign-frame-items).
 */

const MOD = 'dh-weredragon';
const SOURCE = 'Daggerheart: Hope & Fear';
const PETRIFIED_CHANGES = ['major', 'severe'].map(k => ({ key: `system.damageThresholds.${k}`, value: 10, priority: null, type: 'add', phase: 'initial' }));
/** The official Weredrake, Longsword and Zoetrope of Hope & Fear. */
const WEREDRAKE_LINK = '@UUID[Compendium.daggerheart-hope-and-fear.adversaries.Actor.9AA8DwkbUaCjolhN]{Weredrake}';
const LONGSWORD_LINK = '@UUID[Compendium.daggerheart-hope-and-fear.campaign-frame-items.Item.4wNZ6cYETCh8GBVc]{Lady Lavender’s Longsword}';
const ZOETROPE_LINK = '@UUID[Compendium.daggerheart-hope-and-fear.campaign-frame-items.Item.NL5ra3EcDfyhg1y8]{Zoetrope of the Bright Bacchanal}';

const PETRIFIED_TEXT =
    'Until this condition is cleared, the target and the equipment they’re wearing or carrying turn to stone. While under the <em>Petrified Curse</em>, the target is <em>Restrained</em> and <em>Vulnerable</em>, can’t act, and gains a <strong>+10</strong> bonus to their damage thresholds.';
const WEREDRAKE_TEXT = `While under the <em>Weredrake Curse</em>, the target drops their equipment and loot and transforms into a ${WEREDRAKE_LINK} adversary under the GM’s control. After this condition is cleared, the target retains no memory of their time as a weredrake.`;
const CLEARING =
    `<p>A Cursed condition can be cleared only by magic from a spell, ritual, magic item, location, supernatural occurrence, higher power, or some combination of these options. ${LONGSWORD_LINK} and the ${ZOETROPE_LINK} both end curses.</p>`;

/* ------------------------------------------------------------------ */
/*  Items                                                             */
/* ------------------------------------------------------------------ */

export const ITEMS = [
    {
        _id: 'dhwdBrambleSword',
        name: 'Stag Knight’s Bramble Sword',
        type: 'weapon',
        img: 'icons/weapons/swords/sword-guard-steel-green.webp',
        tier: 3,
        trait: 'presence',
        range: 'melee',
        damage: { dice: 'd8', bonus: 7, type: 'physical' },
        burden: 'oneHanded',
        description:
            '<p>A sword from the Starlance Grove. It uses the statistics of an Advanced Cutlass.</p><p>Key to Victory 2 of the Astromancer’s reading (roll 4): a PC wielding this weapon gains a +1 bonus to their Proficiency for attacks against Forlorne.</p>'
    }
];

/* ------------------------------------------------------------------ */
/*  Curses                                                            */
/* ------------------------------------------------------------------ */

export const CURSES = [
    {
        _id: 'dhwdCurseWerdrke',
        name: 'Weredrake Curse',
        img: 'icons/creatures/abilities/dragon-breath-purple.webp',
        status: 'weredrakeCurse',
        statuses: ['weredrakeCurse'],
        changes: [],
        description: `<p>Forlorne’s “Breath Weapon” turns people into weredrakes.</p><p>${WEREDRAKE_TEXT}</p>${CLEARING}`
    },
    {
        _id: 'dhwdCursePetrify',
        name: 'Petrified Curse',
        img: 'icons/magic/earth/strike-body-stone-crumble.webp',
        status: 'petrifiedCurse',
        statuses: ['petrifiedCurse', 'restrained', 'vulnerable'],
        changes: PETRIFIED_CHANGES,
        description: `<p>Forlorne’s “Stone-Cold Gaze” turns creatures and their equipment to stone.</p><p>${PETRIFIED_TEXT}</p>${CLEARING}`
    }
];

export const META = { MOD, SOURCE };
