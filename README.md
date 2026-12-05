# report.berlin

Where to report what in Berlin: Ordnungsamt, traffic lights, street lighting, water, power,
gas, district heating, BVG, S-Bahn, police, landlords and other complaint offices. German and
English.

Live: https://www.martinklein.co/report.berlin/

## How it works

- React 18 + TypeScript + Vite + Tailwind CSS, one page, no backend.
- All entries live in [`src/data/services.ts`](src/data/services.ts): name and description in
  both languages, one URL (or one per language) and optional hotline numbers. The page builds
  its sections from that list. UI text is in [`src/data/ui.ts`](src/data/ui.ts).
- Language: `?lang=de|en` in the URL, otherwise the last choice (localStorage), otherwise the
  browser language. `<html lang>` and the page title follow the choice.

## Keeping it current

Links and numbers were last checked in December 2026 (`LAST_CHECKED` in `services.ts`, shown
in the footer). When you check or change entries, update that value too.

## Development

```bash
npm ci
npm run dev      # http://localhost:5173
npm run verify   # type check, lint, tests
npm run build    # dist/
```

## Deployment

`.github/workflows/pages.yml` runs `verify` and `build` on every push, and on the default
branch uploads `dist/` to GitHub Pages. With Pages Source set to **GitHub Actions**, the site is
served at www.martinklein.co/report.berlin/ through the custom domain of the
`0-k.github.io` user site. The build uses relative asset paths (`base: './'`), so it also
works at the root of another host.

Not an official Berlin website. The linked pages are always the authority.
