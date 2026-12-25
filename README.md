# bodhq.cz

Public website for [bod](https://github.com/bodhq/bod), built with Next.js.
[Documentation](https://docs.bodhq.cz/) lives in the bod repository. Join the
[community on Discord](https://discord.gg/EVzeUAKp7c) for feedback or help.

The preview links to the source setup. Only advertise binary installation when
a public release and its installation assets are available.

## Development

Use Node.js 22 LTS, then run:

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
```

Page content is in `src/content/site.ts` and `src/app/page.tsx`. Interactive
controls are in `src/components/SiteControls.tsx`.

## Brand assets

`src/styles/vendor/bod-tokens.css`, `bod-buttons.css`, the logo and the local font are vendored
from the canonical sources in `bodhq/bod`:

- `packages/core-web/src/ui/styles/tokens.css`
- `packages/core-web/src/ui/styles/buttons.css`
- `packages/core-web/src/ui/actions/button-interactions.ts`
- `apps/web/public/brand/logo-black.svg` and `logo-white.svg`
- `apps/web/public/fonts/plus-jakarta-sans.ttf`
- `apps/web/public/fonts/OFL.txt`

With a local checkout of bod, synchronise all brand assets together:

```sh
npm run brand:sync -- ../bod
```

The sync script converts the Tailwind `@theme` block to `:root` so that the
shared button colors also resolve in plain CSS.
The upstream token file is authoritative. Update the vendored file from that
source rather than adding a second palette. Licences for the font and reused code are in `public/licenses/`.

## Katalog agend

Stránka `/moduly` používá snímek veřejných názvů, závislostí a plánů z repozitáře bod.
Pro obnovu použijte místní kopii se souborem
`apps/web/src/application/module-library/plans.json`. Před zveřejněním porovnejte
výstup s revizí, ze které chcete web sestavit.

```sh
npm run catalog:sync -- ../bod
npm run catalog:sync -- ../bod --check
```

Skript čte pouze manifesty, seznam plánů a jejich české texty
z `apps/web/src/application/i18n/plans-cs.json`. Kód agend se nespouští.
Při přidání agendy doplňte také krátký popis pro čtenáře webu
v `src/content/site.ts` a ikonu v `src/components/AgendaSymbol.tsx`.
Přehled přímých závislostí i výběr na stránce pro vývojáře vycházejí ze
stejných manifestů. Sestavení
webu používá uložený soubor `src/content/catalog.json` bez přístupu ke škole.
Zařazení do přehledu nedokládá dostupnost v instalačním balíčku.

## Publishing

Build settings and automatic publishing are configured in the hosting project.
`main` is the production branch; working branches receive preview deployments.
See [Contributing](CONTRIBUTING.md).

## Licence webu

Příkazy `npm run dev` a `npm run build` připraví `/licenses/site.txt` z licence
webu a oznámení knihoven v místní instalaci. Přehled zahrnuje také licence,
které Next.js dodává se svými interními balíčky. Některé využívá jen při
sestavení. Samotné spuštění `next build` přípravu přeskočí.

Po aktualizaci Next.js ověřte přibalené knihovny a polyfill pro starší
prohlížeče. Soubor `licenses/core-js-<verze>.txt` je nezměněný `LICENSE`
z příslušného vydání [core-js](https://www.npmjs.com/package/core-js).
Pokud se verze změní, doplňte odpovídající licenci. Před nasazením otevřete
v náhledu všechny tři odkazy na licence na stránce `/soukromi`.

## Kontrola původu dat a vzhledu

Soubor `scripts/sources.json` uvádí samostatnou revizi bodu pro vzhled a pro
katalog. Příkaz `npm run sources:check` načte obě revize z GitHubu do dočasných
adresářů. Bez sítě použijte `npm run sources:check -- ../bod`, pokud místní
repozitář obsahuje oba commity. Kontrola nemění soubory webu ani pracovní strom
bodu. Sestavení webu zůstává na této kontrole nezávislé.

Při změně vzhledu spusťte `npm run brand:sync -- ../bod`, u katalogu
`npm run catalog:sync -- ../bod`. Do příslušného pole zapište úplný hash
veřejně dostupného commitu a znovu spusťte kontrolu. Pro porovnání s aktuální
pracovní kopií přidejte za cestu v příkazu synchronizace přepínač `--check`.
