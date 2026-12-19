# my-ui

Tailwind v4 + Base UI component source: scroll motion (`ui/scroll-scene`, `ui/parallax-layers`, `ui/draw-path`), AI chat surfaces (`ui/message`, `ui/bubble`, `ui/marker`, `ui/attachment`, `ui/questionnaire`, `ui/trace`) and the rest of the kit.

## Use

```bash
npm i @prajwalraopersonal/my-ui
```

This package ships **source**, the way shadcn components are consumed: copy the file you need out of `node_modules/@prajwalraopersonal/my-ui/src/components/ui/` into your project, or import it from a subpath if your bundler compiles TSX from `node_modules`.

Your Tailwind v4 stylesheet needs to scan the package:

```css
@import "tailwindcss";
@source "../node_modules/@prajwalraopersonal/my-ui";
```

Design tokens live in `src/index.css` (`./index.css` from the package).

```tsx
import { ScrollScene, ScrollSceneStage } from "@prajwalraopersonal/my-ui/ui/scroll-scene"
```

## Demo

`npm install && npm run dev` runs the example page in this repo.
