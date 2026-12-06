# bodhq.cz

Public website for [bod](https://github.com/bodhq/bod), built with Next.js.
Documentation lives in the bod repository and is linked from this website.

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
from `bodhq/bod` at commit
`e325ea65cf37701bd842d8227479a6facdad05a9`:

- `packages/core-web/src/ui/styles/tokens.css`
- The `.ui-button` and `.button-content` rules from `packages/core-web/src/ui/styles/primitives.css`
- `apps/web/public/brand/logo.svg`
- `apps/web/public/fonts/plus-jakarta-sans.ttf`
- `apps/web/public/fonts/OFL.txt`

The Tailwind-only `@theme` alias block is omitted because this website uses plain CSS.
The upstream token file is authoritative. Update the vendored file from that
source rather than adding a second palette. Font licensing is in `src/assets/OFL.txt`.

## Publishing

Build settings and automatic publishing are configured in the hosting project.
`main` is the production branch; working branches receive preview deployments.
See [Contributing](CONTRIBUTING.md).
