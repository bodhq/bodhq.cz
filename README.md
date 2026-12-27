<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/bodhq/bod/b95e8ec2ce0be80f9bc862e6016bcd688a0ffa55/docs/assets/banner-light.svg">
  <img src="https://raw.githubusercontent.com/bodhq/bod/b95e8ec2ce0be80f9bc862e6016bcd688a0ffa55/docs/assets/banner.svg" alt="bod. Nová generace školních systémů." width="100%">
</picture>

<h1 align="center">bodhq.cz</h1>

<p align="center">Veřejný web maturitního projektu bod. Představuje školní agendy a možnosti nasazení.</p>

<p align="center">
  <a href="#vývoj">Vývoj</a> &nbsp;
  <a href="#vizuální-identita">Značka</a> &nbsp;
  <a href="#katalog-agend">Agendy</a> &nbsp;
  <a href="#publikování">Nasazení</a>
</p>

Web [bodhq.cz](https://bodhq.cz/) běží na Next.js. [Nápověda](https://docs.bodhq.cz/) je součástí [repozitáře bodu](https://github.com/bodhq/bod). Zpětnou vazbu přijímáme na [Discordu](https://discord.gg/EVzeUAKp7c).

Náhled odkazuje na instalaci ze zdrojů. Binární instalaci uvádějte až po vydání veřejné verze s instalačními soubory.

## Vývoj

Použijte Node.js 22 LTS.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
```

Obsah najdete v `src/content/site.ts` a `src/app/page.tsx`, interaktivní prvky v `src/components/SiteControls.tsx`.

## Vizuální identita

Styly `src/styles/vendor/bod-tokens.css` a `bod-buttons.css`, logo a místní písmo přebíráme ze zdrojů v `bodhq/bod`.

- `packages/core-web/src/ui/styles/tokens.css`
- `packages/core-web/src/ui/styles/buttons.css`
- `packages/core-web/src/ui/actions/button-interactions.ts`
- `apps/web/public/brand/logo-black.svg` a `logo-white.svg`
- `apps/web/public/fonts/plus-jakarta-sans.ttf`
- `apps/web/public/fonts/OFL.txt`

Z místní kopie bodu synchronizujte všechny podklady najednou.

```sh
npm run brand:sync -- ../bod
```

Skript převádí blok Tailwindu `@theme` do `:root`, aby barvy tlačítek fungovaly i v běžném CSS. Paletu upravujte v bodu a poté zopakujte synchronizaci. Licence písma a převzatého kódu jsou v `public/licenses/`.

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

## Publikování

Sestavení a nasazení řídí hosting. Větev `main` nasazuje produkci, pracovní větve vytvářejí náhledy. Viz [pravidla vývoje](CONTRIBUTING.md).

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
