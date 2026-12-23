export const MODULE_ID = 'dh-weredragon';
export const HF_ID = 'daggerheart-hope-and-fear';

/** Art from the Hope & Fear module. */
export const HF_ART = `modules/${HF_ID}/assets/art`;
export const ART = {
    intro: `${HF_ART}/book/weredragon-intro.webp`,
    starReading: `${HF_ART}/book/weredragon-starreading.webp`,
    faun: `${HF_ART}/book/weredragon-forlornefaun.webp`,
    dragon: `${HF_ART}/book/weredragon-forlornedragon.webp`,
    weredrake: `${HF_ART}/book/weredragon-weredrake-12-10-25.webp`,
    sword: `${HF_ART}/book/weredragon-item-lavendersword.webp`,
    zoetrope: `${HF_ART}/book/weredragon-item-zoetrope.webp`,
    inciting: `${HF_ART}/book/weredragon-incitingincident.webp`,
    map: `${HF_ART}/book/reign-of-the-weredragon-map-rh-12dec2025.webp`
};

/** Pages of the Hope & Fear rulebook compendium. */
const HF_CHAPTER = `Compendium.${HF_ID}.rules.JournalEntry.daghfear06chapte.JournalEntryPage`;
export const HF_PAGES = {
    frame: `${HF_CHAPTER}.06reignofthewe00`,
    queen: `${HF_CHAPTER}.06theweredrago00`,
    revelations: `${HF_CHAPTER}.06theastromanc00`,
    nightSky: `${HF_CHAPTER}.06nightskyread00`,
    keys: `${HF_CHAPTER}.06keystovictor00`,
    curses: `${HF_CHAPTER}.06curses00000000`,
    forlorne: `${HF_CHAPTER}.06forlornelyko00`
};

/** Status ids for the two curses of the campaign frame. */
export const CURSE = {
    weredrake: 'weredrakeCurse',
    petrified: 'petrifiedCurse'
};

export const PACKS = {
    items: `${MODULE_ID}.weredragon-items`,
    curses: `${MODULE_ID}.weredragon-curses`
};

/** The official Reign of the Weredragon adversaries of Hope & Fear (0.1.1 and later). */
export const HF_ADVERSARIES = `${HF_ID}.adversaries`;
const HF_ACTOR = id => `Compendium.${HF_ADVERSARIES}.Actor.${id}`;
export const ADVERSARY = {
    forlorne: HF_ACTOR('LTTHEBydkQZUUz8a'),
    faun: HF_ACTOR('RPTVMy1nOPJPnID0'),
    dragon: HF_ACTOR('dAG54CXoJEldQARG'),
    weredrake: HF_ACTOR('9AA8DwkbUaCjolhN')
};

/** The official Keys to Victory items of Hope & Fear (0.1.1 and later), in its campaign frame items. */
export const HF_ITEMS = `${HF_ID}.campaign-frame-items`;
const HF_ITEM = id => `Compendium.${HF_ITEMS}.Item.${id}`;
export const KEY_ITEM = {
    longsword: HF_ITEM('4wNZ6cYETCh8GBVc'),
    zoetrope: HF_ITEM('NL5ra3EcDfyhg1y8')
};

/**
 * Documents this module used to ship itself and retired once Hope & Fear shipped the official ones: the
 * adversaries compendium, and the Longsword and the Zoetrope of the items compendium. Their UUIDs redirect
 * to the official documents, so links in older worlds keep working.
 */
const OLD_ACTOR = id => `Compendium.${MODULE_ID}.weredragon-adversaries.Actor.${id}`;
const OLD_ITEM = id => `Compendium.${MODULE_ID}.weredragon-items.Item.${id}`;
export const RETIRED_UUIDS = {
    [OLD_ACTOR('dhwdForlorneFaun')]: ADVERSARY.faun,
    [OLD_ACTOR('dhwdForlorneDrgn')]: ADVERSARY.dragon,
    [OLD_ACTOR('dhwdWeredrake000')]: ADVERSARY.weredrake,
    [OLD_ITEM('dhwdLavenderSwrd')]: KEY_ITEM.longsword,
    [OLD_ITEM('dhwdZoetrope0000')]: KEY_ITEM.zoetrope
};

/** Localize under this module's namespace, with optional format data. */
export const L = (key, data) => (data ? game.i18n.format(`DHWD.${key}`, data) : game.i18n.localize(`DHWD.${key}`));

export const hasHFArt = () => !!game.modules.get(HF_ID)?.active;
