# UI Components

63 components in `src/components/ui/`, each in its own folder with source, types, CSS, and tests. Stack: React 19, Vite, Tailwind CSS v4, Base UI, lucide-react.

## Run the sample page

```bash
npm install
npm run dev
```

The sample page (`src/App.tsx` + `src/showcase/`) renders every component with all variants and customization examples. It opens with desktop, tablet (768px), and mobile (375px) frames of the whole gallery. Use the header toggle for dark mode.

## Use as an npm package

```bash
npm i @prajwalraopersonal/my-ui
```

Peer dependencies: `react`, `react-dom`, `tailwindcss` v4. In your global CSS:

```css
@import "tailwindcss";
@import "@prajwalraopersonal/my-ui/theme.css";
@source "../node_modules/@prajwalraopersonal/my-ui/src/components/ui";
```

Import by subpath: `import { Button } from "@prajwalraopersonal/my-ui/button"`. The published package includes `AGENTS.md` (agent guide) and `docs/COMPONENTS.md` (full component reference).

## Docs

- `docs/COMPONENTS.md` — install, usage, variants, and customization for every component.
- `AGENTS.md` — short rules and a component index for AI agents. This file ships in the npm package.

## Tests and build

```bash
npm test        # 63 component test files + App smoke test
npm run build   # type check + production build
npm run lint    # oxlint
```

## Folder pattern

```
src/components/ui/<name>/
  <name>.tsx       Component and cva variants
  index.ts         Barrel export ("@/components/ui/<name>")
  types.ts         Prop types derived from signatures
  <name>.css       Per-component CSS tokens
  <name>.test.tsx  Unit tests
```
