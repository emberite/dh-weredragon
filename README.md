# Weredragon: Reign of the Weredragon

A Foundry VTT module for running the **Reign of the Weredragon** campaign frame from *Daggerheart: Hope & Fear*. The whole table builds Forlorne Lykona together with the **Villain Builder** and receives the Astromancer's **Night Sky Reading**. The GM runs the weredragon queen, her weredrakes and the curse-breaking Keys to Victory from the official Hope & Fear compendiums, with the book art, a smoother Transform and working curse breakers, and gets a compendium for the two curses.

![The Astromancer's revelations](docs/screenshots/07-sky-revelations-v2.webp)

## Requirements

- [**Foundry VTT**](https://foundryvtt.com/) v14
- [**Daggerheart**](https://foundryborne.online/) system 2.14.0 or later
- [**Daggerheart: Hope & Fear**](https://www.foundryvtt.store/products/daggerheart-hope-and-fear) module (`daggerheart-hope-and-fear`) **0.1.1 or later**: provides Forlorne Lykona and the weredrake (its **Adversaries** compendium), Lady Lavender's Longsword and the Zoetrope of the Bright Bacchanal (its campaign frame items), the art (Forlorne, the weredrake, the Astromancer, Lady Lavender's Longsword, the Zoetrope) and the rulebook pages this module links to. This module doesn't include any of that art. With an older Hope & Fear the GM gets a warning to update it.
- Optional: [**Dice So Nice**](https://foundryvtt.com/packages/dice-so-nice) for 3D dice in both apps

This module conflicts with the other campaign frame modules (`dh-potluck`, `dh-5banners`, `dh-horizon`). Run one campaign frame at a time.

## Installation

In Foundry's **Add-on Modules → Install Module**, paste this manifest URL:

```
https://github.com/emberite/dh-weredragon/releases/latest/download/module.json
```

## Features

Both apps are in the **Reign of the Weredragon** section of the Daggerheart sidebar menu. You can also open them with the macros `game.modules.get('dh-weredragon').api.openVillainBuilder()` and `game.modules.get('dh-weredragon').api.openNightSky()`. They are shared table apps: everyone sees the same state live. **Show to everyone** opens an app on every connected client. Players' changes go through the GM, so a GM needs to be connected.

### Villain Builder (session zero)

Build the weredragon queen together before character creation, from the 40 prompts of the book's Villain Builder.

1. **Setup (GM):** choose **Folded slips** (a number of prompts cut out and scattered on the table) or the **Roll table** (a d4 for tens and a d10 for ones, with used prompts rerolled automatically). Then choose how many prompts to use (15 by default) and who sits at the table, in turn order.
2. **At the table:** on their turn, a player picks a slip (or rolls), reads the prompt aloud and answers it. Anyone can ask a follow-up question, which the answering player can answer. The prompt can be **passed** to another player or **discarded**, in which case the same player draws again. *Ctrl+Enter* submits.
3. **What Whelvia knows:** every answer collects in the side panel. When the slips run out (or the target number is answered), the GM writes everything to the journal **Forlorne Lykona, as the Table Tells It**. The GM can edit answers, finish early or go back to the table.

| | |
|---|---|
| ![Choosing folded slips and seating the players](docs/screenshots/01-villain-setup-v2.webp) | ![Folded prompt slips scattered on the table](docs/screenshots/02-villain-table-v2.webp) |
| **Setup:** folded slips or the roll table, and who sits where. | **The table:** it's Isolde's turn to pick a slip. |
| ![A player answering a prompt while another asks a follow-up](docs/screenshots/03-villain-prompt-v2.webp) | ![The finished portrait of the weredragon queen](docs/screenshots/04-villain-done-v2.webp) |
| **A prompt:** Gravel answers while Isolde asks a follow-up. | **Done:** eight answers, ready to write to a journal. |

### Night Sky Reading (Heaven's Eye)

The Astromancer's reading of the five revelations.

1. **Roll the stars:** the players collectively roll 5d6. Each player can roll a star, or roll all the remaining ones at once.
2. **Read the sky (GM):** click a lit cell of the Night Sky Reading table to place a die showing that number in that revelation's column. You can also drag a die onto a column, or use **Place the rest**. The chosen cells are joined into a constellation. The app warns when two revelations send the party to the same location ("spread out where the PCs have to go"). **Edit the table** replaces any entry with your own after session zero.
3. **Reveal:** the five revelations appear for everyone as cards with their rules. A chat card is posted and the journal **The Astromancer's Reading** is written, with one page per revelation after the Astromancer's art.
   - **First revelation:** each player whispers a secret Forlorne is hiding. The secrets land on a GM-only journal page, for the GM to pick one between sessions.
   - **Second revelation:** the powerful ally's pool of 3 Hope, which players spend by clicking. The GM refills it for each new scene with Forlorne.
   - **Fifth revelation:** a checklist (secret, ally, both keys). With all four, Forlorne appears alone, without Feed on Fear and Terrifying.
   - The Keys to Victory link to their items: the system's SRD equipment, Hope & Fear's Lady Lavender's Longsword and Zoetrope, or this module's Stag Knight's Bramble Sword.

| | |
|---|---|
| ![Players rolling the stars](docs/screenshots/05-sky-rolling-v2.webp) | ![The GM's dice placed in the table, joined into a constellation](docs/screenshots/06-sky-placed-v2.webp) |
| **Roll the stars:** three of five dice rolled by the players. | **Read the sky:** the GM placed every die; the chosen cells form a constellation. |

![The Astromancer's Reading journal open on the third revelation](docs/screenshots/09-reading-journal-v2.webp)

The reading journal: one page per revelation, here Key to Victory 1 with the Zoetrope of the Bright Bacchanal.

### Compendiums

![Forlorne's Dragon Form from Hope & Fear, with the book art](docs/screenshots/08-forlorne-v3.webp)

Forlorne Lykona (her framework, **Faun Form** and **Dragon Form**) and the **Weredrake** are the official actors in Hope & Fear's **Adversaries** compendium. They ship with generic art; this module gives them the book art as portrait and token, in the compendium and on every copy imported into the world (following the world's **Compendium Art** choices for Hope & Fear). The same goes for **Lady Lavender's Longsword** and the **Zoetrope of the Bright Bacchanal** in Hope & Fear's campaign frame items: they get the book art, and every copy gets its curse-breaking action (**Curse Breaker**, **Light the Zoetrope**), which the official items don't have. World copies made while this module was off get the book art and the action when the GM loads the world; art someone chose is left alone.

Under **Reign of the Weredragon** in the compendium sidebar, behind the campaign frame's cover art:

- **Weredragon Items:** the Stag Knight's Bramble Sword (Advanced Cutlass statistics).
- **Weredragon Curses:** the **Weredrake Curse** and the **Petrified Curse** as features you can drop on a character or adversary.

### Curses and automation

- The two curses are also **status conditions** in the token HUD. Forlorne's **Breath Weapon** and **Stone-Cold Gaze** apply them through the system's effect buttons: the module marks the official features' curse effects with these conditions. The Petrified Curse also makes the target Restrained and Vulnerable and adds +10 to their damage thresholds.
- While cursed, a token takes the **weredrake's shape** or **turns the color of stone**. Clearing the curse restores it.
- Using **Curse Breaker** (Lady Lavender's Longsword) or **Light the Zoetrope** clears every curse on your targeted creatures and posts a chat message.
- Forlorne's **Transform** feature (the system's transform action on the official forms) swaps her token between her Faun Form and Dragon Form, keeping the HP and Stress she has marked and her conditions. This module grows or shrinks her token around its center and announces the change in chat. `game.modules.get('dh-weredragon').api.transform(token)` swaps the forms without the feature. Daggerheart 2.14 and 2.15 charge a transform's cost (Forlorne's 1 Stress) only after the swap, on the form she left, so the Stress was lost with an error; this module pays it before the swap instead. The fix switches itself off from system 2.16.0.

Each automation can be turned off in the module settings.

### Upgrading from 0.2.x and earlier

Versions before 0.3.0 had their own **Weredragon Adversaries** compendium and their own Lady Lavender's Longsword and Zoetrope. They are gone; their links (for example the Weredrake in the Breath Weapon of an imported Dragon Form, or a Key to Victory in an older reading journal) now open the official documents. Forlorne actors you imported from them keep working, and their Transform swaps to the official other form. Longswords and Zoetropes already on characters keep breaking curses.

## Development

The items and curses compendiums are built from `data/packs.mjs` (the adversaries, the Longsword and the Zoetrope are Hope & Fear's):

```sh
npm install
npm run build   # writes src/<pack>/*.json and compiles packs/
```

Document ids are derived from names, so rebuilding keeps every UUID stable. Stop Foundry (or disable the module) before rebuilding, because Foundry locks the packs while the module is active.

- `scripts/state.mjs` holds the rules of both apps as pure reducers with no Foundry dependencies; the active GM applies every change.
- Releases are built by `.github/workflows/release.yml`. Publish a GitHub release tagged `vX.Y.Z`, and the workflow stamps the version and attaches `module.json` and `module.zip`.

## License

The Weredragon module (its code, templates, styles and original content) is released under the [MIT License](LICENSE). © 2026 emberite.

The MIT License doesn't cover Daggerheart material. The Reign of the Weredragon campaign frame, Forlorne Lykona, the weredrake, the Villain Builder prompts, the Night Sky Reading table and the Keys to Victory are from *Daggerheart: Hope & Fear* by Darrington Press. The [Daggerheart: Hope & Fear](https://www.foundryvtt.store/products/daggerheart-hope-and-fear) module's art and rulebook pages are loaded from that module at runtime and are not included in this repository; the screenshots show it in use.

This product includes materials from the
Daggerheart System Reference Document
2.0, © Critical Role, LLC. under the terms of
the Darrington Press Community Gaming
(DPCGL) License. More information can be
found at
https://www.daggerheart.com. There are
no previous modifications by others.
