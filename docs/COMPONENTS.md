# Components guide

Install, use, and customize all 63 components in `src/components/ui/`.

Stack: React 19, Vite, TypeScript, Tailwind CSS v4, Base UI (`@base-ui/react`), lucide-react icons, cva for variants. Style: shadcn `base-nova` (see `components.json`).

AI agents: read `AGENTS.md` at the repo root first. It has the short rules and a component index table.

## 1. Quick start in a new project

### 1.0 Install from npm (published package)

```bash
npm i @prajwalraopersonal/my-ui
```

Peer dependencies (your app owns them): `react`, `react-dom`, `tailwindcss` v4. All other runtime libraries install as package dependencies.

In your global CSS, import the theme and tell Tailwind to scan the package source. Tailwind v4 does not scan node_modules by default, so `@source` is required or component classes will be missing.

```css
@import "tailwindcss";
@import "@prajwalraopersonal/my-ui/theme.css";
@source "../node_modules/@prajwalraopersonal/my-ui/src/components/ui";
```

Adjust the `@source` path to your project layout. The path is relative to the CSS file that holds the directive.

Import components by subpath:

```tsx
import { Button } from "@prajwalraopersonal/my-ui/button"
import { Badge } from "@prajwalraopersonal/my-ui/badge"
```

The package root barrel (`import { Button } from "@prajwalraopersonal/my-ui"`) also works. Prefer subpaths in apps. Subpaths keep builds small.

AI agents: the installed package carries `AGENTS.md` at its root and `docs/COMPONENTS.md` under `docs/`. Agent instructions live in `AGENTS.md`.

The rest of this section (1.1 onward) covers setting up a project from source, and the copy-folder install method in 1.5.

### 1.1 Base packages

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app

# Core styling and component runtime
npm i tailwindcss @tailwindcss/vite tw-animate-css class-variance-authority cn @base-ui/react lucide-react shadcn
npm i @fontsource-variable/geist   # optional, the font used in this repo
```

Component-specific runtime packages (install only what you copy):

| Components | Package |
| --- | --- |
| calendar | `react-day-picker`, `date-fns` |
| carousel | `embla-carousel-react` |
| chart | `recharts` |
| command | `cmdk` |
| input-otp | `input-otp` |
| questionnaire, message-scroller | `@shadcn/react` |
| resizable | `react-resizable-panels` |
| lib/highlighter.tsx + hooks/use-highlighted-code.ts (optional helpers, no component imports them) | `shiki` |

### 1.2 Vite and TypeScript alias

Components import each other through the `@` alias. Set it in both places.

`vite.config.ts`:

```ts
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import path from "node:path"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
})
```

`tsconfig.app.json`:

```json
{ "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }
```

Components also import the `cn` helper from `src/lib/utils.ts` in some files and from the `cn` package in most files. This repo re-exports it: `src/lib/utils.ts` contains `export { cn } from "cn"`. Keep one source. New files should import `{ cn }` from `@/lib/utils`.

### 1.3 Theme CSS

Copy `src/index.css` from this repo into your project. It holds:

- Tailwind v4 imports (`tailwindcss`, `tw-animate-css`, `shadcn/tailwind.css`, Geist Variable body font, Fraunces Variable display font).
- The `dark` custom variant: `@custom-variant dark (&:is(.dark *));`
- `@theme inline` mapping from token names to CSS variables.
- Light tokens in `:root` and dark tokens in `.dark`.

Main tokens: `--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--chart-1` to `--chart-5`, `--sidebar-*`, and `--radius` (single source for the radius scale).

Change the theme by editing token values only. Do not edit component files for a color change.

Dark mode toggle (the pattern `src/App.tsx` uses):

```tsx
const [dark, setDark] = useState(false)
useEffect(() => {
  document.documentElement.classList.toggle("dark", dark)
}, [dark])
```

### 1.4 shadcn CLI config

For CLI installs, your project needs a `components.json`. The one in this repo:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "base-nova",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/index.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

`base-nova` matters. Base UI variants differ from Radix variants (for example `render` prop instead of `asChild`).

### 1.5 Install components

Registry components (53 folders). Add them in dependency order (button first):

```bash
npx shadcn@latest add accordion alert alert-dialog aspect-ratio avatar badge breadcrumb button button-group calendar card carousel chart checkbox collapsible combobox command context-menu dialog drawer dropdown-menu empty field hover-card input input-group input-otp item kbd label menubar native-select navigation-menu pagination popover progress radio-group resizable scroll-area select separator sheet sidebar skeleton slider spinner switch table tabs textarea toggle toggle-group tooltip
```

Custom components (10 folders). Copy these folders with your file tool or terminal:

```bash
cp -r src/components/ui/{attachment,bubble,code-block,direction,marker,message,message-scroller,questionnaire,toast,trace} path/to/your-project/src/components/ui/
```

Then install their runtime packages from the table in 1.1 (`@shadcn/react` for questionnaire and message-scroller).

Copy method for any component: copy the whole `<name>/` folder. Keep the `@` alias, or update `@/components/ui/<name>` imports inside copied files to your alias. Each folder is self-contained: `<name>.tsx`, `index.ts`, `types.ts`, `<name>.css`, `<name>.test.tsx`.

## 2. Usage basics

Import through the barrel folder. The path `@/components/ui/button` resolves to `button/index.ts`, which re-exports the component and its types.

```tsx
import { Button, type ButtonProps } from "@/components/ui/button"
```

Rules that apply to every component:

- Compose parts in the order shown in each Usage snippet. Items go inside their group (SelectItem in SelectGroup, TabsTrigger in TabsList).
- Dialog-family components always need a Title part. Use `className="sr-only"` when the title is not visible.
- Overlays manage their own z-index and portals. Do not add manual z-index classes to Dialog, Sheet, Popover, Select, or menu content unless you own the stacking context.
- Base UI uses `render={ <Button /> }` for custom triggers. There is no Radix `asChild` in this stack.
- Semantic tokens only in new code: `bg-primary`, `text-muted-foreground`, `border-border`. Never raw palette classes such as `bg-blue-500`.

## 3. Customization

Four levels, from safest to deepest. Stop at the lowest level that works.

### 3.1 Variant and size props

Most components take cva props. Values are listed per component below.

```tsx
<Button variant="outline" size="sm">Save</Button>
<Badge variant="secondary">New</Badge>
<TabsList variant="line">…</TabsList>
```

### 3.2 className overrides

`className` merges last through `cn()` (tailwind-merge behavior). Use it for layout and one-off visual tweaks.

```tsx
<Button className="h-11 rounded-full px-6">Custom pill</Button>
<Card className="border-primary/40 bg-muted/40">…</Card>
```

Conditional classes: use `cn()` instead of template-literal ternaries.

### 3.3 Theme tokens in index.css

Colors, radius, and fonts live in `src/index.css`. Examples:

```css
:root {
  --primary: oklch(0.205 0 0);
  --radius: 0.625rem; /* drives --radius-sm through --radius-4xl */
}
```

Radius scale: `sm` = radius × 0.6, `md` = × 0.8, `lg` = radius, `xl` = × 1.4, `2xl` = × 1.8, `3xl` = × 2.2, `4xl` = × 2.6. Change `--radius` once and every component corner follows.

Fonts: `--font-sans` in `@theme inline` sets Geist Variable for body and UI text. `--font-heading` sets Fraunces Variable for display headings. The base layer applies `--font-heading` to `h1` through `h6`. This pairing is intentional. See the anti-slop rules in section 3.3d and `AGENTS.md`.

Charts: series colors from `config` inject `--color-<key>` variables. Token defaults are `--chart-1` to `--chart-5` in `:root` and `.dark`.

### 3.3a Base colors: neutral, slate, stone (light and dark)

Three base colors ship in `src/index.css`. Each has a light block and a dark block.

| Base color | Light selector | Dark selector | Character |
| --- | --- | --- | --- |
| neutral | `:root` (default) | `.dark` | Pure gray. Default theme. |
| slate | `[data-theme="slate"]` | `.dark[data-theme="slate"]` | Cool blue-gray. |
| stone | `[data-theme="stone"]` | `.dark[data-theme="stone"]` | Warm gray. |

Apply one to the whole page:

```tsx
document.documentElement.dataset.theme = "slate"
```

Scope one to a subtree. CSS variables cascade to descendants, so previews work without touching the page theme:

```tsx
<div data-theme="stone" className="dark">
  <Button>Dark stone scoped preview</Button>
</div>
```

Add a fourth base color: copy one token block pair in `src/index.css`, rename the selectors to your value (for example `[data-theme="ocean"]` and `.dark[data-theme="ocean"]`), and set your token values. Components need no changes.

The sample page Themes section (`src/showcase/ThemeShowcase.tsx`) shows all six combinations (3 colors × light/dark) and applies a color to the whole page.

### 3.3b Brand theming with brand.json

`src/showcase/brand.json` defines brand tokens. The Brand theming section in the sample page ingests it live: edit the JSON, apply, and the preview scope takes the brand values. The rest of the page is unchanged.

Schema (`BrandConfig` in `src/showcase/types.ts`):

| Field | Required | Maps to |
| --- | --- | --- |
| `colors.primary` | yes | `--primary` |
| `colors.primaryForeground` | no | `--primary-foreground` |
| `colors.background` | no | `--background` |
| `colors.foreground` | no | `--foreground` |
| `colors.accent` | no | `--accent` |
| `colors.border` | no | `--border` |
| `colors.ring` | no | `--ring` |
| `name` | no | Display only. No CSS variable. |
| `radius` | no | `--radius` (whole radius scale follows) |
| `font` | no | `--font-sans` |

Values are CSS color strings. Hex and oklch both work.

Use it in your app: fetch or import your brand JSON at startup, validate `colors.primary`, then write the variables on a wrapper element (scoped, as in the demo) or on `:root` (global). Invalid JSON or a missing primary keeps the previous theme and surfaces an error. Parse helper: `src/showcase/parseJson.ts` (`parseJsonConfig`).

### 3.3c Per-component theming with comp.json

`src/showcase/comp.json` holds one slice per component. The Per-component theming section ingests it live and maps each slice to props at the usage site.

Schema (`CompThemeConfig` in `src/showcase/types.ts`):

| Slice | Fields | Maps to |
| --- | --- | --- |
| `button` | `variant`, `size`, `radius`, `className` | Button props, `borderRadius` style, `className` |
| `badge` | `variant` | Badge `variant` prop |
| `card` | `className` | Card `className` |
| `input` | `className` | Input `className` |

Variant and size values are validated against the allowed lists. An invalid value blocks the whole apply and shows an error. Nothing partially applies.

Honest scope: components do not read comp.json by themselves. Your composition layer reads the config once and passes values down. That is the pattern the demo implements. Add slices for more components the same way (validate, then map to props).

### 3.3d Anti-slop design constraints (mandatory for agents)

This package follows the strict anti-slop rules in `AGENTS.md`. Read that section before you build UI with these components. Summary:

- No banned fonts (Inter, Roboto, Poppins, Open Sans, and the full list in AGENTS.md). This theme pairs Fraunces Variable (display serif) with Geist Variable (body grotesque) on purpose.
- No indigo, violet, purple, or blue-600 primary accents. No purple/blue/pink gradients. No neon glows, blur orbs, or decorative glassmorphism.
- No pure-white-on-gray sterile surfaces. The neutral theme uses warm paper with white cards and warm 1px borders.
- No 3-card feature grids, sparkle or robot AI icons, or `shadow-lg`/`shadow-xl` depth defaults.
- Run the four-point self-audit in AGENTS.md (font, color, gradient, intentionality) before you ship UI code.

Exceptions need an explicit user DESIGN.md or brand specification.

### 3.4 Edit the cva variants in the component file

Variants are `cva` objects at the top of files such as `button/button.tsx`, `badge/badge.tsx`, `toggle/toggle.tsx`. Add a variant there, then use it like a built-in. Types follow automatically because `types.ts` derives props from the component signature.

```ts
// button/button.tsx — add a success variant next to the others
variant: {
  success: "bg-emerald-600 text-white hover:bg-emerald-600/80",
}
```

Then: `<Button variant="success">Saved</Button>`. Add a showcase row and a test for the new variant (see section 5).

### 3.5 Per-component CSS files

Every folder has `<name>.css`. It is imported by `<name>.tsx`. It defines a customization token on the root slot:

```css
[data-slot="button"] {
  --ui-button-radius: var(--radius-lg);
}
```

Override in your app CSS:

```css
[data-slot="button"] {
  --ui-button-radius: 999px;
}
```

Honest scope note: most visual styling lives in cva and Tailwind classes inside `<name>.tsx`. The CSS file is the per-component entry point for token overrides and future component CSS. Global theme tokens stay in `src/index.css` by design (shadcn convention).

### 3.6 data-slot selectors

Every part carries a stable `data-slot` attribute. Use descendant selectors for deep customization without editing component files:

```css
[data-slot="card"] [data-slot="card-title"] {
  letter-spacing: 0.01em;
}
```

Prefer variant props and tokens first. Use data-slot CSS only when no prop or token covers the need.

### 3.7 Render prop for custom elements

Base UI triggers render a custom element with `render`:

```tsx
<DialogTrigger render={ <Button variant="outline" /> }>Open</DialogTrigger>
<Button nativeButton={false} render={ <a href="/docs" /> }>Docs</Button>
```

`nativeButton={false}` tells the Button primitive that the rendered element is not a `<button>`, so semantics stay correct.

### 3.8 RTL

Wrap the app in DirectionProvider and set `dir` on the root element:

```tsx
<DirectionProvider direction="rtl">
  <div dir="rtl">…</div>
</DirectionProvider>
```

Base UI primitives read the context and flip automatically. Tailwind `rtl:` variants (used in calendar) respond to the `dir` attribute.

## 4. Component reference

How to read each entry: purpose, install command, shortest working composition, variant values with defaults, options and composition requirements, then the files in its folder.

### accordion

Collapsible sections. One panel opens at a time by default.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add accordion
```

Or copy the folder `src/components/ui/accordion/` from this repo.

Import: `from "@/components/ui/accordion"`

Usage:

```tsx
<Accordion defaultValue={["item-1"]}>
  <AccordionItem value="item-1">
    <AccordionTrigger>Section title</AccordionTrigger>
    <AccordionContent>Panel text.</AccordionContent>
  </AccordionItem>
</Accordion>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

`value` on each item is required. `defaultValue` takes an array of open item values. Item, Trigger, and Content must stay inside Accordion.

Files: `src/components/ui/accordion/accordion.tsx`, `types.ts` (`AccordionProps`, `AccordionItemProps`, `AccordionTriggerProps`, `AccordionContentProps`), `accordion.css`, `accordion.test.tsx`. Test: `npx vitest run src/components/ui/accordion/accordion.test.tsx`.

### alert

Inline message box for status, warning, or error text.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add alert
```

Or copy the folder `src/components/ui/alert/` from this repo.

Import: `from "@/components/ui/alert"`

Usage:

```tsx
<Alert variant="destructive">
  <TriangleAlertIcon />
  <AlertTitle>Sync failed</AlertTitle>
  <AlertDescription>Check your connection.</AlertDescription>
  <AlertAction>
    <Button size="xs" variant="ghost">Retry</Button>
  </AlertAction>
</Alert>
```

Variants:

- `variant`: `default`, `destructive` (default: `default`)

Options:

`variant` is `default` or `destructive`. AlertAction pins content to the top-right corner. Icon goes directly inside Alert.

Files: `src/components/ui/alert/alert.tsx`, `types.ts` (`AlertProps`, `AlertTitleProps`, `AlertDescriptionProps`, `AlertActionProps`), `alert.css`, `alert.test.tsx`. Test: `npx vitest run src/components/ui/alert/alert.test.tsx`.

### alert-dialog

Modal dialog that asks the user to confirm a critical action.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add alert-dialog
```

Or copy the folder `src/components/ui/alert-dialog/` from this repo.

Import: `from "@/components/ui/alert-dialog"`

Usage:

```tsx
<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive" />}>
    Delete
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
    <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Title is required for screen readers. Use `open` and `onOpenChange` to control state. Triggers accept a `render` prop (Base UI), not `asChild`.

Files: `src/components/ui/alert-dialog/alert-dialog.tsx`, `types.ts` (`AlertDialogProps`, `AlertDialogActionProps`, `AlertDialogCancelProps`, `AlertDialogContentProps`, `AlertDialogDescriptionProps`, `AlertDialogFooterProps`, `AlertDialogHeaderProps`, `AlertDialogMediaProps`, `AlertDialogOverlayProps`, `AlertDialogPortalProps`, `AlertDialogTitleProps`, `AlertDialogTriggerProps`), `alert-dialog.css`, `alert-dialog.test.tsx`. Test: `npx vitest run src/components/ui/alert-dialog/alert-dialog.test.tsx`.

### aspect-ratio

Box that keeps a fixed width-to-height ratio.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add aspect-ratio
```

Or copy the folder `src/components/ui/aspect-ratio/` from this repo.

Import: `from "@/components/ui/aspect-ratio"`

Usage:

```tsx
<AspectRatio ratio={16 / 9} className="bg-muted">
  <img src="/photo.jpg" alt="Landscape" className="size-full object-cover" />
</AspectRatio>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

`ratio` is a required number (width / height). The component stores it in the `--ratio` CSS variable. Size the box with `className` width utilities.

Files: `src/components/ui/aspect-ratio/aspect-ratio.tsx`, `types.ts` (`AspectRatioProps`), `aspect-ratio.css`, `aspect-ratio.test.tsx`. Test: `npx vitest run src/components/ui/aspect-ratio/aspect-ratio.test.tsx`.

### attachment

File attachment chip with media preview and actions.

Copy the folder `src/components/ui/attachment/` from this repo. This component is custom to this repo and is not in the public registry.

Import: `from "@/components/ui/attachment"`

Usage:

```tsx
<Attachment state="done">
  <AttachmentMedia variant="icon">
    <FileTextIcon />
  </AttachmentMedia>
  <AttachmentContent>
    <AttachmentTitle>report.pdf</AttachmentTitle>
    <AttachmentDescription>2 MB</AttachmentDescription>
  </AttachmentContent>
  <AttachmentActions>
    <AttachmentAction aria-label="Remove" />
  </AttachmentActions>
</Attachment>
```

Variants:

- cva group 1: `size`: `default`, `sm`, `xs` (default: `-`)
- cva group 1: `orientation`: `horizontal`, `vertical` (default: `-`)
- cva group 2: `variant`: `icon`, `image` (default: `icon`)

Options:

`state`: idle, uploading, processing, error, done. `size`: default, sm, xs. `orientation`: horizontal, vertical. Media `variant`: icon, image. Wrap many attachments in AttachmentGroup for a scroll row.

Files: `src/components/ui/attachment/attachment.tsx`, `types.ts` (`AttachmentProps`, `AttachmentGroupProps`, `AttachmentMediaProps`, `AttachmentContentProps`, `AttachmentTitleProps`, `AttachmentDescriptionProps`, `AttachmentActionsProps`, `AttachmentActionProps`, `AttachmentTriggerProps`), `attachment.css`, `attachment.test.tsx`. Test: `npx vitest run src/components/ui/attachment/attachment.test.tsx`.

### avatar

Profile image with text fallback and size variants.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add avatar
```

Or copy the folder `src/components/ui/avatar/` from this repo.

Import: `from "@/components/ui/avatar"`

Usage:

```tsx
<Avatar size="sm">
  <AvatarImage src="/ada.png" alt="Ada Lovelace" />
  <AvatarFallback>AL</AvatarFallback>
</Avatar>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

`size`: default, sm, lg. Always render AvatarFallback for the failed-image state. Extras: AvatarBadge (status dot), AvatarGroup, AvatarGroupCount.

Files: `src/components/ui/avatar/avatar.tsx`, `types.ts` (`AvatarProps`, `AvatarImageProps`, `AvatarFallbackProps`, `AvatarGroupProps`, `AvatarGroupCountProps`, `AvatarBadgeProps`), `avatar.css`, `avatar.test.tsx`. Test: `npx vitest run src/components/ui/avatar/avatar.test.tsx`.

### badge

Small status label.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add badge
```

Or copy the folder `src/components/ui/badge/` from this repo.

Import: `from "@/components/ui/badge"`

Usage:

```tsx
<Badge variant="secondary">New</Badge>
```

Variants:

- `variant`: `default`, `secondary`, `destructive`, `outline`, `ghost`, `link` (default: `default`)

Options:

`variant`: default, secondary, destructive, outline, ghost, link. Render as a link with the `render` prop and an anchor element with an href.

Files: `src/components/ui/badge/badge.tsx`, `types.ts` (`BadgeProps`), `badge.css`, `badge.test.tsx`. Test: `npx vitest run src/components/ui/badge/badge.test.tsx`.

### breadcrumb

Trail of links that shows the current page path.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add breadcrumb
```

Or copy the folder `src/components/ui/breadcrumb/` from this repo.

Import: `from "@/components/ui/breadcrumb"`

Usage:

```tsx
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Docs</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

BreadcrumbPage sets aria-current automatically. BreadcrumbSeparator accepts custom icon children. BreadcrumbEllipsis collapses long trails.

Files: `src/components/ui/breadcrumb/breadcrumb.tsx`, `types.ts` (`BreadcrumbProps`, `BreadcrumbListProps`, `BreadcrumbItemProps`, `BreadcrumbLinkProps`, `BreadcrumbPageProps`, `BreadcrumbSeparatorProps`, `BreadcrumbEllipsisProps`), `breadcrumb.css`, `breadcrumb.test.tsx`. Test: `npx vitest run src/components/ui/breadcrumb/breadcrumb.test.tsx`.

### bubble

Chat message bubble with variants and reactions.

Copy the folder `src/components/ui/bubble/` from this repo. This component is custom to this repo and is not in the public registry.

Import: `from "@/components/ui/bubble"`

Usage:

```tsx
<BubbleGroup>
  <Bubble variant="secondary" align="start">
    <BubbleContent>Hello there</BubbleContent>
    <BubbleReactions side="bottom" align="start">👍 2</BubbleReactions>
  </Bubble>
</BubbleGroup>
```

Variants:

- cva group 1: `variant`: `default`, `secondary`, `muted`, `tinted`, `outline`, `ghost`, `destructive` (default: `default`)
- cva group 2: `side`: `top`, `bottom` (default: `bottom`)
- cva group 2: `align`: `start`, `end` (default: `end`)

Options:

`variant`: default, secondary, muted, tinted, outline, ghost, destructive. `align`: start, end (whole bubble). Reactions `side`: top, bottom. `align`: start, end.

Files: `src/components/ui/bubble/bubble.tsx`, `types.ts` (`BubbleGroupProps`, `BubbleProps`, `BubbleContentProps`, `BubbleReactionsProps`), `bubble.css`, `bubble.test.tsx`. Test: `npx vitest run src/components/ui/bubble/bubble.test.tsx`.

### button

Button and link-button with variant and size styles.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add button
```

Or copy the folder `src/components/ui/button/` from this repo.

Import: `from "@/components/ui/button"`

Usage:

```tsx
<Button variant="outline" size="sm">
  <SearchIcon data-icon="inline-start" />
  Search
</Button>

{/* As a link: */}
<Button nativeButton={false} render={<a href="/docs" />}>
  Docs
</Button>
```

Variants:

- `variant`: `default`, `outline`, `secondary`, `ghost`, `destructive`, `link` (default: `default`)
- `size`: `default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg` (default: `default`)

Options:

`variant`: default, outline, secondary, ghost, destructive, link. `size`: default, xs, sm, lg, icon, icon-xs, icon-sm, icon-lg. Icons inside buttons take `data-icon="inline-start"` or `inline-end` and no size class. Loading state: compose Spinner + disabled, there is no isLoading prop.

Files: `src/components/ui/button/button.tsx`, `types.ts` (`ButtonProps`), `button.css`, `button.test.tsx`. Test: `npx vitest run src/components/ui/button/button.test.tsx`.

### button-group

Joined row or column of buttons and controls.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add button-group
```

Or copy the folder `src/components/ui/button-group/` from this repo.

Import: `from "@/components/ui/button-group"`

Usage:

```tsx
<ButtonGroup orientation="horizontal">
  <Button variant="outline">Copy</Button>
  <Button variant="outline">Paste</Button>
</ButtonGroup>
```

Variants:

- `orientation`: `horizontal`, `vertical` (default: `horizontal`)

Options:

`orientation`: horizontal, vertical. Children need data-slot elements (Button, Input, SelectTrigger) for the joined corners to work. ButtonGroupText and ButtonGroupSeparator are the side parts.

Files: `src/components/ui/button-group/button-group.tsx`, `types.ts` (`ButtonGroupProps`, `ButtonGroupSeparatorProps`, `ButtonGroupTextProps`), `button-group.css`, `button-group.test.tsx`. Test: `npx vitest run src/components/ui/button-group/button-group.test.tsx`.

### calendar

Date picker calendar built on react-day-picker.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add calendar
```

Or copy the folder `src/components/ui/calendar/` from this repo.

Import: `from "@/components/ui/calendar"`

Usage:

```tsx
<Calendar
  mode="single"
  selected={date}
  onSelect={setDate}
  defaultMonth={date}
/>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Built on react-day-picker. `mode`: single, range, multiple. `selected` alone does not set the displayed month. Use `defaultMonth`. `buttonVariant` (default, outline, ghost) styles day buttons. `classNames` and `components` pass through to DayPicker.

Files: `src/components/ui/calendar/calendar.tsx`, `types.ts` (`CalendarProps`, `CalendarDayButtonProps`), `calendar.css`, `calendar.test.tsx`. Test: `npx vitest run src/components/ui/calendar/calendar.test.tsx`.

### card

Container with header, content, and footer slots.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add card
```

Or copy the folder `src/components/ui/card/` from this repo.

Import: `from "@/components/ui/card"`

Usage:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Deploy</CardTitle>
    <CardDescription>Production</CardDescription>
    <CardAction>
      <Button size="sm" variant="outline">Open</Button>
    </CardAction>
  </CardHeader>
  <CardContent>Body text.</CardContent>
  <CardFooter>
    <Button size="sm">Publish</Button>
  </CardFooter>
</Card>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Use the full slot composition. Do not put everything in CardContent. CardAction sits in the header right corner.

Files: `src/components/ui/card/card.tsx`, `types.ts` (`CardProps`, `CardHeaderProps`, `CardFooterProps`, `CardTitleProps`, `CardActionProps`, `CardDescriptionProps`, `CardContentProps`), `card.css`, `card.test.tsx`. Test: `npx vitest run src/components/ui/card/card.test.tsx`.

### carousel

Slide carousel with previous and next buttons.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add carousel
```

Or copy the folder `src/components/ui/carousel/` from this repo.

Import: `from "@/components/ui/carousel"`

Usage:

```tsx
<Carousel>
  <CarouselContent>
    <CarouselItem>Slide one</CarouselItem>
    <CarouselItem>Slide two</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Built on Embla. `orientation`: horizontal, vertical. `opts` and `plugins` pass to Embla. `setApi` receives the Embla API. Previous/Next render buttons with sr-only labels. Slides need a sized parent.

Files: `src/components/ui/carousel/carousel.tsx`, `types.ts` (`CarouselProps`, `CarouselContentProps`, `CarouselItemProps`, `CarouselPreviousProps`, `CarouselNextProps`, `CarouselApi`, `CarouselOptions`, `CarouselPlugin`), `carousel.css`, `carousel.test.tsx`. Test: `npx vitest run src/components/ui/carousel/carousel.test.tsx`.

### chart

Chart container and tooltip built on recharts.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add chart
```

Or copy the folder `src/components/ui/chart/` from this repo.

Import: `from "@/components/ui/chart"`

Usage:

```tsx
const config = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
} satisfies ChartConfig

<ChartContainer config={config} className="h-[200px]">
  <BarChart data={data}>
    <Bar dataKey="desktop" fill="var(--color-desktop)" />
    <ChartTooltip content={<ChartTooltipContent />} />
  </BarChart>
</ChartContainer>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Built on recharts. ChartConfig lives in types.ts. Each series takes `color` or per-theme `theme: { light, dark }`. ChartContainer injects `--color-<key>` variables. ChartTooltipContent `indicator`: dot, line, dashed.

Files: `src/components/ui/chart/chart.tsx`, `types.ts` (`ChartContainerProps`, `ChartTooltipProps`, `ChartTooltipContentProps`, `ChartLegendProps`, `ChartLegendContentProps`, `ChartStyleProps`, `ChartConfig`), `chart.css`, `chart.test.tsx`. Test: `npx vitest run src/components/ui/chart/chart.test.tsx`.

### checkbox

Checkbox with checked, unchecked, and indeterminate states.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add checkbox
```

Or copy the folder `src/components/ui/checkbox/` from this repo.

Import: `from "@/components/ui/checkbox"`

Usage:

```tsx
<div className="flex items-center gap-2">
  <Checkbox id="agree" defaultChecked />
  <Label htmlFor="agree">I agree</Label>
</div>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Props: `checked`, `defaultChecked`, `indeterminate`, `disabled`, `onCheckedChange(checked, details)`. Give it an `id` and pair with Label `htmlFor`.

Files: `src/components/ui/checkbox/checkbox.tsx`, `types.ts` (`CheckboxProps`), `checkbox.css`, `checkbox.test.tsx`. Test: `npx vitest run src/components/ui/checkbox/checkbox.test.tsx`.

### code-block

Code display block with header, copy button, and line variants.

Copy the folder `src/components/ui/code-block/` from this repo. This component is custom to this repo and is not in the public registry.

Import: `from "@/components/ui/code-block"`

Usage:

```tsx
<CodeBlock>
  <CodeBlockHeader>
    <CodeBlockTitle>app.ts</CodeBlockTitle>
    <CodeBlockCopyButton value={code} />
  </CodeBlockHeader>
  <CodeBlockContent lineNumbers>{code}</CodeBlockContent>
</CodeBlock>
```

Variants:

- cva group 1: `variant`: `default`, `destructive` (default: `default`)
- cva group 2: `variant`: `default`, `added`, `removed`, `highlighted` (default: `default`)

Options:

`variant`: default, destructive. `size`: default, sm. CodeBlockContent props: `lineNumbers`, `wrap`, `startLine`. CodeBlockLine `variant`: default, added, removed, highlighted. CopyButton needs the raw string in `value` and uses navigator.clipboard.

Files: `src/components/ui/code-block/code-block.tsx`, `types.ts` (`CodeBlockProps`, `CodeBlockHeaderProps`, `CodeBlockTitleProps`, `CodeBlockActionsProps`, `CodeBlockCopyButtonProps`, `CodeBlockContentProps`, `CodeBlockLineProps`, `CodeBlockFooterProps`), `code-block.css`, `code-block.test.tsx`. Test: `npx vitest run src/components/ui/code-block/code-block.test.tsx`.

### collapsible

Single collapsible section.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add collapsible
```

Or copy the folder `src/components/ui/collapsible/` from this repo.

Import: `from "@/components/ui/collapsible"`

Usage:

```tsx
<Collapsible>
  <CollapsibleTrigger>More info</CollapsibleTrigger>
  <CollapsibleContent>Detail text.</CollapsibleContent>
</Collapsible>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Props: `open`, `defaultOpen`, `onOpenChange`. The trigger gets aria-expanded. Content stays mounted while closed (hidden), so tests should check aria-expanded, not presence.

Files: `src/components/ui/collapsible/collapsible.tsx`, `types.ts` (`CollapsibleProps`, `CollapsibleTriggerProps`, `CollapsibleContentProps`), `collapsible.css`, `collapsible.test.tsx`. Test: `npx vitest run src/components/ui/collapsible/collapsible.test.tsx`.

### combobox

Autocomplete input with a filterable listbox.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add combobox
```

Or copy the folder `src/components/ui/combobox/` from this repo.

Import: `from "@/components/ui/combobox"`

Usage:

```tsx
<Combobox>
  <ComboboxInput placeholder="Pick a fruit" />
  <ComboboxContent>
    <ComboboxList>
      {fruits.map((fruit) => (
        <ComboboxItem key={fruit} value={fruit}>
          {fruit}
        </ComboboxItem>
      ))}
    </ComboboxList>
  </ComboboxContent>
</Combobox>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Base UI combobox. Root props: `items`, `value`, `defaultValue`, `onValueChange`, `multiple`, `open`. Input extras: `showTrigger`, `showClear`. Chips mode: Root `multiple`, then ComboboxChips wrapping ComboboxChip items and ComboboxChipsInput; chips take no `value` prop, children carry the label.

Files: `src/components/ui/combobox/combobox.tsx`, `types.ts` (`ComboboxProps`, `ComboboxInputProps`, `ComboboxContentProps`, `ComboboxListProps`, `ComboboxItemProps`, `ComboboxGroupProps`, `ComboboxLabelProps`, `ComboboxCollectionProps`, `ComboboxEmptyProps`, `ComboboxSeparatorProps`, `ComboboxChipsProps`, `ComboboxChipProps`, `ComboboxChipsInputProps`, `ComboboxTriggerProps`, `ComboboxValueProps`), `combobox.css`, `combobox.test.tsx`. Test: `npx vitest run src/components/ui/combobox/combobox.test.tsx`.

### command

Command palette list, built on cmdk.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add command
```

Or copy the folder `src/components/ui/command/` from this repo.

Import: `from "@/components/ui/command"`

Usage:

```tsx
<Command>
  <CommandInput placeholder="Search…" />
  <CommandList>
    <CommandEmpty>No results.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem onSelect={run}>New project</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Built on cmdk. Filtering is built in: type to filter, CommandEmpty shows when nothing matches. Dialog form: CommandDialog wraps Dialog and renders a sr-only title. Items fire `onSelect`.

Files: `src/components/ui/command/command.tsx`, `types.ts` (`CommandProps`, `CommandDialogProps`, `CommandInputProps`, `CommandListProps`, `CommandEmptyProps`, `CommandGroupProps`, `CommandItemProps`, `CommandShortcutProps`, `CommandSeparatorProps`), `command.css`, `command.test.tsx`. Test: `npx vitest run src/components/ui/command/command.test.tsx`.

### context-menu

Menu that opens on right-click.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add context-menu
```

Or copy the folder `src/components/ui/context-menu/` from this repo.

Import: `from "@/components/ui/context-menu"`

Usage:

```tsx
<ContextMenu>
  <ContextMenuTrigger className="flex h-28 border border-dashed">
    Right-click here
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Back</ContextMenuItem>
    <ContextMenuItem>Reload</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Opens on right-click (contextmenu event). Same item family as DropdownMenu: checkbox items, radio items, submenus, labels, separators, shortcuts.

Files: `src/components/ui/context-menu/context-menu.tsx`, `types.ts` (`ContextMenuProps`, `ContextMenuTriggerProps`, `ContextMenuContentProps`, `ContextMenuItemProps`, `ContextMenuCheckboxItemProps`, `ContextMenuRadioItemProps`, `ContextMenuLabelProps`, `ContextMenuSeparatorProps`, `ContextMenuShortcutProps`, `ContextMenuGroupProps`, `ContextMenuPortalProps`, `ContextMenuSubProps`, `ContextMenuSubContentProps`, `ContextMenuSubTriggerProps`, `ContextMenuRadioGroupProps`), `context-menu.css`, `context-menu.test.tsx`. Test: `npx vitest run src/components/ui/context-menu/context-menu.test.tsx`.

### dialog

Modal dialog window.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add dialog
```

Or copy the folder `src/components/ui/dialog/` from this repo.

Import: `from "@/components/ui/dialog"`

Usage:

```tsx
<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>
    Open dialog
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Description.</DialogDescription>
    </DialogHeader>
    <p>Body.</p>
    <DialogFooter>
      <DialogClose render={<Button />}>Done</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

DialogTitle is required for accessibility (use className="sr-only" when hidden). DialogContent props: `showCloseButton` (default true). Control with `open` / `onOpenChange`. Base UI uses `render`, not Radix `asChild`.

Files: `src/components/ui/dialog/dialog.tsx`, `types.ts` (`DialogProps`, `DialogCloseProps`, `DialogContentProps`, `DialogDescriptionProps`, `DialogFooterProps`, `DialogHeaderProps`, `DialogOverlayProps`, `DialogPortalProps`, `DialogTitleProps`, `DialogTriggerProps`), `dialog.css`, `dialog.test.tsx`. Test: `npx vitest run src/components/ui/dialog/dialog.test.tsx`.

### direction

Right-to-left direction provider from Base UI.

Copy the folder `src/components/ui/direction/` from this repo. This component is custom to this repo and is not in the public registry.

Import: `from "@/components/ui/direction"`

Usage:

```tsx
<DirectionProvider direction="rtl">
  <App />
</DirectionProvider>

// Inside any child:
const dir = useDirection() // "ltr" | "rtl"
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Re-export of @base-ui/react/direction-provider. The provider renders no DOM node and sets no dir attribute by itself. Primitives read the context. Set dir on your root element too when you need CSS [dir=rtl] selectors.

Files: `src/components/ui/direction/direction.tsx`, `types.ts` (`DirectionProviderProps`, `UseDirectionReturn`), `direction.css`, `direction.test.tsx`. Test: `npx vitest run src/components/ui/direction/direction.test.tsx`.

### drawer

Slide-in panel from a screen edge, with swipe support.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add drawer
```

Or copy the folder `src/components/ui/drawer/` from this repo.

Import: `from "@/components/ui/drawer"`

Usage:

```tsx
<Drawer showSwipeHandle>
  <DrawerTrigger render={<Button variant="outline" />}>
    Open drawer
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Filters</DrawerTitle>
      <DrawerDescription>Refine the list.</DrawerDescription>
    </DrawerHeader>
  </DrawerContent>
</Drawer>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

`swipeDirection`: down (default), up, left, right. `showSwipeHandle`: boolean. `snapPoints`: array of fractions. Title is required. Nested drawers stack with the bleed/peek parts built in.

Files: `src/components/ui/drawer/drawer.tsx`, `types.ts` (`DrawerProps`, `DrawerPortalProps`, `DrawerOverlayProps`, `DrawerSwipeHandleProps`, `DrawerTriggerProps`, `DrawerCloseProps`, `DrawerContentProps`, `DrawerHeaderProps`, `DrawerFooterProps`, `DrawerTitleProps`, `DrawerDescriptionProps`), `drawer.css`, `drawer.test.tsx`. Test: `npx vitest run src/components/ui/drawer/drawer.test.tsx`.

### dropdown-menu

Menu that opens from a trigger button.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add dropdown-menu
```

Or copy the folder `src/components/ui/dropdown-menu/` from this repo.

Import: `from "@/components/ui/dropdown-menu"`

Usage:

```tsx
<DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="outline" />}>
    Open menu
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>Actions</DropdownMenuLabel>
    <DropdownMenuItem>
      Copy link
      <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Items go inside DropdownMenuGroup. Item `variant`: default, destructive. Also: CheckboxItem, RadioGroup + RadioItem, Sub + SubTrigger + SubContent, Separator, Portal. `defaultOpen` opens it at mount (tests, demos).

Files: `src/components/ui/dropdown-menu/dropdown-menu.tsx`, `types.ts` (`DropdownMenuProps`, `DropdownMenuPortalProps`, `DropdownMenuTriggerProps`, `DropdownMenuContentProps`, `DropdownMenuGroupProps`, `DropdownMenuLabelProps`, `DropdownMenuItemProps`, `DropdownMenuCheckboxItemProps`, `DropdownMenuRadioGroupProps`, `DropdownMenuRadioItemProps`, `DropdownMenuSeparatorProps`, `DropdownMenuShortcutProps`, `DropdownMenuSubProps`, `DropdownMenuSubTriggerProps`, `DropdownMenuSubContentProps`), `dropdown-menu.css`, `dropdown-menu.test.tsx`. Test: `npx vitest run src/components/ui/dropdown-menu/dropdown-menu.test.tsx`.

### empty

Empty state placeholder with icon, title, and action.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add empty
```

Or copy the folder `src/components/ui/empty/` from this repo.

Import: `from "@/components/ui/empty"`

Usage:

```tsx
<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon">
      <FolderOpenIcon />
    </EmptyMedia>
    <EmptyTitle>No projects yet</EmptyTitle>
    <EmptyDescription>Get started by creating one.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button size="sm">New project</Button>
  </EmptyContent>
</Empty>
```

Variants:

- `variant`: `default`, `icon` (default: `default`)

Options:

EmptyMedia `variant`: default, icon. Note: EmptyMedia renders data-slot="empty-icon", not empty-media. EmptyContent holds the call to action.

Files: `src/components/ui/empty/empty.tsx`, `types.ts` (`EmptyProps`, `EmptyHeaderProps`, `EmptyTitleProps`, `EmptyDescriptionProps`, `EmptyContentProps`, `EmptyMediaProps`), `empty.css`, `empty.test.tsx`. Test: `npx vitest run src/components/ui/empty/empty.test.tsx`.

### field

Form field layout: group, label, description, and error slots.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add field
```

Or copy the folder `src/components/ui/field/` from this repo.

Import: `from "@/components/ui/field"`

Usage:

```tsx
<FieldGroup>
  <Field data-invalid>
    <FieldLabel htmlFor="email">Email</FieldLabel>
    <Input id="email" aria-invalid />
    <FieldDescription>We never share it.</FieldDescription>
    <FieldError errors={[{ message: "Email is required." }]} />
  </Field>
</FieldGroup>
```

Variants:

- `orientation`: `vertical`, `horizontal`, `responsive` (default: `vertical`)

Options:

Field `orientation`: vertical, horizontal, responsive. Validation: `data-invalid` on Field, `aria-invalid` on the control. Disabled: `data-disabled` on Field, `disabled` on the control. FieldSet + FieldLegend group related checkboxes or radios. FieldError takes `errors={[{ message }]}` or children.

Files: `src/components/ui/field/field.tsx`, `types.ts` (`FieldProps`, `FieldLabelProps`, `FieldDescriptionProps`, `FieldErrorProps`, `FieldGroupProps`, `FieldLegendProps`, `FieldSeparatorProps`, `FieldSetProps`, `FieldContentProps`, `FieldTitleProps`), `field.css`, `field.test.tsx`. Test: `npx vitest run src/components/ui/field/field.test.tsx`.

### hover-card

Card that appears when the user hovers a trigger.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add hover-card
```

Or copy the folder `src/components/ui/hover-card/` from this repo.

Import: `from "@/components/ui/hover-card"`

Usage:

```tsx
<HoverCard>
  <HoverCardTrigger href="/ada">@ada</HoverCardTrigger>
  <HoverCardContent>Card content on hover.</HoverCardContent>
</HoverCard>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Built on Base UI PreviewCard. Trigger renders an anchor when `href` is set. `defaultOpen` / `open` control it (tests, demos).

Files: `src/components/ui/hover-card/hover-card.tsx`, `types.ts` (`HoverCardProps`, `HoverCardTriggerProps`, `HoverCardContentProps`), `hover-card.css`, `hover-card.test.tsx`. Test: `npx vitest run src/components/ui/hover-card/hover-card.test.tsx`.

### input

Single-line text input.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add input
```

Or copy the folder `src/components/ui/input/` from this repo.

Import: `from "@/components/ui/input"`

Usage:

```tsx
<Input placeholder="Your name" />
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Every native input prop passes through. No size variants: use className utilities such as h-11 for a one-off taller input. aria-invalid styles the invalid state.

Files: `src/components/ui/input/input.tsx`, `types.ts` (`InputProps`), `input.css`, `input.test.tsx`. Test: `npx vitest run src/components/ui/input/input.test.tsx`.

### input-group

Input with add-ons and buttons inside the border.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add input-group
```

Or copy the folder `src/components/ui/input-group/` from this repo.

Import: `from "@/components/ui/input-group"`

Usage:

```tsx
<InputGroup>
  <InputGroupAddon align="inline-start">
    <SearchIcon />
  </InputGroupAddon>
  <InputGroupInput placeholder="Search…" />
  <InputGroupAddon align="inline-end">
    <InputGroupButton>Go</InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

Variants:

- cva group 1: `align`: `inline-start`, `inline-end`, `block-start`, `block-end` (default: `inline-start`)
- cva group 2: `size`: `xs`, `sm`, `icon-xs`, `icon-sm` (default: `xs`)

Options:

Addon `align`: inline-start, inline-end, block-start, block-end. Button `size`: xs, sm, icon-xs, icon-sm. Always use InputGroupInput/InputGroupTextarea inside InputGroup, never raw Input. InputGroupText for static text addons.

Files: `src/components/ui/input-group/input-group.tsx`, `types.ts` (`InputGroupProps`, `InputGroupAddonProps`, `InputGroupButtonProps`, `InputGroupTextProps`, `InputGroupInputProps`, `InputGroupTextareaProps`), `input-group.css`, `input-group.test.tsx`. Test: `npx vitest run src/components/ui/input-group/input-group.test.tsx`.

### input-otp

One-time code input with separate digit slots.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add input-otp
```

Or copy the folder `src/components/ui/input-otp/` from this repo.

Import: `from "@/components/ui/input-otp"`

Usage:

```tsx
<InputOTP maxLength={4}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Built on input-otp. `maxLength` required in practice. Slots take `index` (0-based) and read the shared context. `value` + `onChange` control it. InputOTPSeparator has role="separator".

Files: `src/components/ui/input-otp/input-otp.tsx`, `types.ts` (`InputOTPProps`, `InputOTPGroupProps`, `InputOTPSlotProps`, `InputOTPSeparatorProps`), `input-otp.css`, `input-otp.test.tsx`. Test: `npx vitest run src/components/ui/input-otp/input-otp.test.tsx`.

### item

List item row with media, content, and actions.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add item
```

Or copy the folder `src/components/ui/item/` from this repo.

Import: `from "@/components/ui/item"`

Usage:

```tsx
<ItemGroup>
  <Item variant="outline" size="sm">
    <ItemMedia variant="icon">
      <BellIcon />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Notification</ItemTitle>
      <ItemDescription>You have a new message.</ItemDescription>
    </ItemContent>
    <ItemActions>
      <Button size="sm">Open</Button>
    </ItemActions>
  </Item>
</ItemGroup>
```

Variants:

- cva group 1: `variant`: `default`, `outline`, `muted` (default: `default`)
- cva group 1: `size`: `default`, `sm`, `xs` (default: `default`)
- cva group 2: `variant`: `default`, `icon`, `image` (default: `default`)

Options:

Item `variant`: default, outline, muted. `size`: default, sm, xs. ItemMedia `variant`: default, icon, image. ItemHeader/ItemFooter for stacked layouts. ItemSeparator between rows.

Files: `src/components/ui/item/item.tsx`, `types.ts` (`ItemProps`, `ItemMediaProps`, `ItemContentProps`, `ItemActionsProps`, `ItemGroupProps`, `ItemSeparatorProps`, `ItemTitleProps`, `ItemDescriptionProps`, `ItemHeaderProps`, `ItemFooterProps`), `item.css`, `item.test.tsx`. Test: `npx vitest run src/components/ui/item/item.test.tsx`.

### kbd

Keyboard key label.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add kbd
```

Or copy the folder `src/components/ui/kbd/` from this repo.

Import: `from "@/components/ui/kbd"`

Usage:

```tsx
<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Plain presentational parts. KbdGroup lays keys in a row with separators handled by spacing.

Files: `src/components/ui/kbd/kbd.tsx`, `types.ts` (`KbdProps`, `KbdGroupProps`), `kbd.css`, `kbd.test.tsx`. Test: `npx vitest run src/components/ui/kbd/kbd.test.tsx`.

### label

Form label text.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add label
```

Or copy the folder `src/components/ui/label/` from this repo.

Import: `from "@/components/ui/label"`

Usage:

```tsx
<Label htmlFor="email">Email</Label>
<Input id="email" />
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Native label element. Pair with `htmlFor` + control `id` so clicks focus the control. Works with Checkbox, RadioGroupItem, and Switch ids too.

Files: `src/components/ui/label/label.tsx`, `types.ts` (`LabelProps`), `label.css`, `label.test.tsx`. Test: `npx vitest run src/components/ui/label/label.test.tsx`.

### marker

Conversation divider or system-note row.

Copy the folder `src/components/ui/marker/` from this repo. This component is custom to this repo and is not in the public registry.

Import: `from "@/components/ui/marker"`

Usage:

```tsx
<Marker variant="separator">
  <MarkerIcon>
    <SparklesIcon />
  </MarkerIcon>
  <MarkerContent>New messages</MarkerContent>
</Marker>
```

Variants:

- `variant`: `default`, `separator`, `border` (default: `-`)

Options:

`variant`: default, separator, border. Render as a link with `render={<a href="…" />}`. Use for conversation dividers and system notes (shadcn chat Marker).

Files: `src/components/ui/marker/marker.tsx`, `types.ts` (`MarkerProps`, `MarkerIconProps`, `MarkerContentProps`), `marker.css`, `marker.test.tsx`. Test: `npx vitest run src/components/ui/marker/marker.test.tsx`.

### menubar

Desktop menu bar menu.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add menubar
```

Or copy the folder `src/components/ui/menubar/` from this repo.

Import: `from "@/components/ui/menubar"`

Usage:

```tsx
<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        New file
        <MenubarShortcut>⌘N</MenubarShortcut>
      </MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Built from DropdownMenu parts. MenubarMenu takes no `value` prop in this wrapper. Trigger has role menuitem, not button. Full item family mirrors DropdownMenu (checkbox, radio, submenus, labels).

Files: `src/components/ui/menubar/menubar.tsx`, `types.ts` (`MenubarProps`, `MenubarPortalProps`, `MenubarMenuProps`, `MenubarTriggerProps`, `MenubarContentProps`, `MenubarGroupProps`, `MenubarSeparatorProps`, `MenubarLabelProps`, `MenubarItemProps`, `MenubarShortcutProps`, `MenubarCheckboxItemProps`, `MenubarRadioGroupProps`, `MenubarRadioItemProps`, `MenubarSubProps`, `MenubarSubTriggerProps`, `MenubarSubContentProps`), `menubar.css`, `menubar.test.tsx`. Test: `npx vitest run src/components/ui/menubar/menubar.test.tsx`.

### message

Chat message row with avatar, header, and footer.

Copy the folder `src/components/ui/message/` from this repo. This component is custom to this repo and is not in the public registry.

Import: `from "@/components/ui/message"`

Usage:

```tsx
<MessageGroup>
  <Message align="end">
    <MessageAvatar>
      <Avatar size="sm">
        <AvatarFallback>YO</AvatarFallback>
      </Avatar>
    </MessageAvatar>
    <MessageContent>
      <MessageHeader>You</MessageHeader>
      <p>Message text.</p>
      <MessageFooter>10:25 AM</MessageFooter>
    </MessageContent>
  </Message>
</MessageGroup>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

`align`: start, end on Message (sets data-align). Compose with Bubble for the colored surface, or plain MessageContent text. Reserved message parts: Avatar, Header, Footer.

Files: `src/components/ui/message/message.tsx`, `types.ts` (`MessageGroupProps`, `MessageProps`, `MessageAvatarProps`, `MessageContentProps`, `MessageFooterProps`, `MessageHeaderProps`), `message.css`, `message.test.tsx`. Test: `npx vitest run src/components/ui/message/message.test.tsx`.

### message-scroller

Chat scroll container that follows new messages.

Copy the folder `src/components/ui/message-scroller/` from this repo. This component is custom to this repo and is not in the public registry.

Import: `from "@/components/ui/message-scroller"`

Usage:

```tsx
<MessageScrollerProvider>
  <MessageScroller className="h-64">
    <MessageScrollerViewport aria-label="Conversation">
      <MessageScrollerContent>
        <MessageScrollerItem messageId="m1">First</MessageScrollerItem>
        <MessageScrollerItem messageId="m2" scrollAnchor>
          Latest
        </MessageScrollerItem>
      </MessageScrollerContent>
    </MessageScrollerViewport>
    <MessageScrollerButton direction="end" />
  </MessageScroller>
</MessageScrollerProvider>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

From @shadcn/react/message-scroller. Provider props: `autoScroll`, `defaultScrollPosition` (start, end, last-anchor). Button `direction`: start, end; `variant`/`size` forward to Button. Hooks: useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility (must be inside the provider).

Files: `src/components/ui/message-scroller/message-scroller.tsx`, `types.ts` (`MessageScrollerProviderProps`, `MessageScrollerProps`, `MessageScrollerViewportProps`, `MessageScrollerContentProps`, `MessageScrollerItemProps`, `MessageScrollerButtonProps`), `message-scroller.css`, `message-scroller.test.tsx`. Test: `npx vitest run src/components/ui/message-scroller/message-scroller.test.tsx`.

### native-select

Native browser select element with icon.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add native-select
```

Or copy the folder `src/components/ui/native-select/` from this repo.

Import: `from "@/components/ui/native-select"`

Usage:

```tsx
<NativeSelect size="sm" aria-label="Fruit">
  <NativeSelectOptGroup label="Citrus">
    <NativeSelectOption value="orange">Orange</NativeSelectOption>
  </NativeSelectOptGroup>
</NativeSelect>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

`size`: sm, default (types.ts NativeSelectProps). Every native select prop except size passes through. Use when native behavior (form submit, mobile pickers) matters more than custom styling.

Files: `src/components/ui/native-select/native-select.tsx`, `types.ts` (`NativeSelectProps`, `NativeSelectOptGroupProps`, `NativeSelectOptionProps`), `native-select.css`, `native-select.test.tsx`. Test: `npx vitest run src/components/ui/native-select/native-select.test.tsx`.

### navigation-menu

Site navigation menu with dropdown panels.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add navigation-menu
```

Or copy the folder `src/components/ui/navigation-menu/` from this repo.

Import: `from "@/components/ui/navigation-menu"`

Usage:

```tsx
<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem value="docs">
      <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/install">Installation</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Root `align`: start, end (positioner). Items open on hover or focus. Plain links: NavigationMenuLink directly inside NavigationMenuItem with no trigger. navigationMenuTriggerStyle is exported for custom triggers.

Files: `src/components/ui/navigation-menu/navigation-menu.tsx`, `types.ts` (`NavigationMenuProps`, `NavigationMenuContentProps`, `NavigationMenuIndicatorProps`, `NavigationMenuItemProps`, `NavigationMenuLinkProps`, `NavigationMenuListProps`, `NavigationMenuTriggerProps`, `NavigationMenuPositionerProps`), `navigation-menu.css`, `navigation-menu.test.tsx`. Test: `npx vitest run src/components/ui/navigation-menu/navigation-menu.test.tsx`.

### pagination

Page number navigation.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add pagination
```

Or copy the folder `src/components/ui/pagination/` from this repo.

Import: `from "@/components/ui/pagination"`

Usage:

```tsx
<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="/page-1" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/page-2" isActive>
        2
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="/page-3" />
    </PaginationItem>
  </PaginationContent>
</Pagination>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

PaginationLink props live in types.ts (`isActive`, Button `size`, anchor props). Note: links render role="button" (Button primitive with render anchor). PaginationPrevious/Next take `text` to change the visible label; aria-labels stay fixed. PaginationEllipsis for gaps.

Files: `src/components/ui/pagination/pagination.tsx`, `types.ts` (`PaginationLinkProps`, `PaginationProps`, `PaginationContentProps`, `PaginationEllipsisProps`, `PaginationItemProps`, `PaginationNextProps`, `PaginationPreviousProps`), `pagination.css`, `pagination.test.tsx`. Test: `npx vitest run src/components/ui/pagination/pagination.test.tsx`.

### popover

Floating panel anchored to a trigger.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add popover
```

Or copy the folder `src/components/ui/popover/` from this repo.

Import: `from "@/components/ui/popover"`

Usage:

```tsx
<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>
    Open popover
  </PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Title</PopoverTitle>
      <PopoverDescription>Description.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Content takes positioner props: `side`, `align`, `sideOffset`, `alignOffset`. Control with `open` / `defaultOpen` / `onOpenChange`.

Files: `src/components/ui/popover/popover.tsx`, `types.ts` (`PopoverProps`, `PopoverContentProps`, `PopoverDescriptionProps`, `PopoverHeaderProps`, `PopoverTitleProps`, `PopoverTriggerProps`), `popover.css`, `popover.test.tsx`. Test: `npx vitest run src/components/ui/popover/popover.test.tsx`.

### progress

Progress bar with value.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add progress
```

Or copy the folder `src/components/ui/progress/` from this repo.

Import: `from "@/components/ui/progress"`

Usage:

```tsx
<Progress value={60}>
  <ProgressLabel>Uploading</ProgressLabel>
  <ProgressValue />
</Progress>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

`value` 0-100. Pass `value={null}` for indeterminate. The wrapper always renders Track + Indicator after children. Root role is progressbar with aria-valuenow/min/max.

Files: `src/components/ui/progress/progress.tsx`, `types.ts` (`ProgressProps`, `ProgressTrackProps`, `ProgressIndicatorProps`, `ProgressLabelProps`, `ProgressValueProps`), `progress.css`, `progress.test.tsx`. Test: `npx vitest run src/components/ui/progress/progress.test.tsx`.

### questionnaire

Multi-step questionnaire flow.

Copy the folder `src/components/ui/questionnaire/` from this repo. This component is custom to this repo and is not in the public registry.

Import: `from "@/components/ui/questionnaire"`

Usage:

```tsx
<Questionnaire
  items={[{ name: "drink", choices: [{ value: "tea" }] }]}
  onSubmit={(e) => e.preventDefault()}
>
  <QuestionnaireProgress />
  <QuestionnaireItem name="drink">
    <QuestionnaireTitle>Pick a drink</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="tea">Tea</QuestionnaireChoice>
    </QuestionnaireChoices>
  </QuestionnaireItem>
  <QuestionnaireActions>
    <QuestionnairePrevious />
    <QuestionnaireNext />
    <QuestionnaireSubmit />
  </QuestionnaireActions>
</Questionnaire>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

From @shadcn/react/questionnaire. Root `items`: [{ name, choices?, required?, disabled? }]. Item `name` must match. Choice without `multiple` on the item renders a radio. Previous is not rendered on the first item; Next is not rendered on the last. QuestionnaireProgress with no children renders its own current/total text. Action buttons accept Button `variant` and `size`.

Files: `src/components/ui/questionnaire/questionnaire.tsx`, `types.ts` (`QuestionnaireProps`, `QuestionnaireActionsProps`, `QuestionnaireChoiceProps`, `QuestionnaireChoiceDescriptionProps`, `QuestionnaireChoicesProps`, `QuestionnaireDescriptionProps`, `QuestionnaireErrorProps`, `QuestionnaireInputProps`, `QuestionnaireItemProps`, `QuestionnaireNextProps`, `QuestionnairePreviousProps`, `QuestionnaireProgressProps`, `QuestionnaireSkipProps`, `QuestionnaireSubmitProps`, `QuestionnaireTitleProps`), `questionnaire.css`, `questionnaire.test.tsx`. Test: `npx vitest run src/components/ui/questionnaire/questionnaire.test.tsx`.

### radio-group

Radio button group.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add radio-group
```

Or copy the folder `src/components/ui/radio-group/` from this repo.

Import: `from "@/components/ui/radio-group"`

Usage:

```tsx
<RadioGroup defaultValue="card" aria-label="Payment">
  <div className="flex items-center gap-2">
    <RadioGroupItem value="card" id="pay-card" />
    <Label htmlFor="pay-card">Card</Label>
  </div>
</RadioGroup>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Props: `value`, `defaultValue`, `onValueChange(value, details)`, `disabled`. Each item needs `value` and an `id` for its Label.

Files: `src/components/ui/radio-group/radio-group.tsx`, `types.ts` (`RadioGroupProps`, `RadioGroupItemProps`), `radio-group.css`, `radio-group.test.tsx`. Test: `npx vitest run src/components/ui/radio-group/radio-group.test.tsx`.

### resizable

Resizable split panels.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add resizable
```

Or copy the folder `src/components/ui/resizable/` from this repo.

Import: `from "@/components/ui/resizable"`

Usage:

```tsx
<ResizablePanelGroup orientation="horizontal" className="h-44">
  <ResizablePanel defaultSize={60}>Left</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={40}>Right</ResizablePanel>
</ResizablePanelGroup>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Built on react-resizable-panels. `orientation`: horizontal, vertical. Panel props: `defaultSize`, `minSize`, `maxSize`, `collapsible`. The group needs an explicit height (className) or it collapses.

Files: `src/components/ui/resizable/resizable.tsx`, `types.ts` (`ResizableHandleProps`, `ResizablePanelProps`, `ResizablePanelGroupProps`), `resizable.css`, `resizable.test.tsx`. Test: `npx vitest run src/components/ui/resizable/resizable.test.tsx`.

### scroll-area

Custom styled scroll container.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add scroll-area
```

Or copy the folder `src/components/ui/scroll-area/` from this repo.

Import: `from "@/components/ui/scroll-area"`

Usage:

```tsx
<ScrollArea className="h-44 w-56">
  <div className="p-3">Long scrollable content…</div>
</ScrollArea>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Vertical by default. For horizontal scrolling, add ScrollBar orientation="horizontal" and a w-max inner row. ScrollBar thumb renders only when content overflows (needs real layout).

Files: `src/components/ui/scroll-area/scroll-area.tsx`, `types.ts` (`ScrollAreaProps`, `ScrollBarProps`), `scroll-area.css`, `scroll-area.test.tsx`. Test: `npx vitest run src/components/ui/scroll-area/scroll-area.test.tsx`.

### select

Dropdown select list.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add select
```

Or copy the folder `src/components/ui/select/` from this repo.

Import: `from "@/components/ui/select"`

Usage:

```tsx
<Select onValueChange={setValue}>
  <SelectTrigger aria-label="Fruit">
    <SelectValue placeholder="Pick a fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Fruit</SelectLabel>
      <SelectItem value="apple">Apple</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Items must sit inside SelectGroup when grouped (SelectItem → SelectGroup). Trigger `size`: sm, default. Root props: `items` (for typeahead data), `value`, `defaultValue`, `onValueChange(value, details)`.

Files: `src/components/ui/select/select.tsx`, `types.ts` (`SelectProps`, `SelectContentProps`, `SelectGroupProps`, `SelectItemProps`, `SelectLabelProps`, `SelectScrollDownButtonProps`, `SelectScrollUpButtonProps`, `SelectSeparatorProps`, `SelectTriggerProps`, `SelectValueProps`), `select.css`, `select.test.tsx`. Test: `npx vitest run src/components/ui/select/select.test.tsx`.

### separator

Horizontal or vertical divider line.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add separator
```

Or copy the folder `src/components/ui/separator/` from this repo.

Import: `from "@/components/ui/separator"`

Usage:

```tsx
<Separator orientation="vertical" className="h-8" />
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

`orientation`: horizontal (default), vertical. Base UI separator always exposes role="separator" with aria-orientation. There is no Radix-style `decorative` prop.

Files: `src/components/ui/separator/separator.tsx`, `types.ts` (`SeparatorProps`), `separator.css`, `separator.test.tsx`. Test: `npx vitest run src/components/ui/separator/separator.test.tsx`.

### sheet

Dialog that slides in from a screen edge.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add sheet
```

Or copy the folder `src/components/ui/sheet/` from this repo.

Import: `from "@/components/ui/sheet"`

Usage:

```tsx
<Sheet>
  <SheetTrigger render={<Button variant="outline" />}>
    Open sheet
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Title</SheetTitle>
      <SheetDescription>Description.</SheetDescription>
    </SheetHeader>
    <p>Body.</p>
  </SheetContent>
</Sheet>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

`side`: top, right, bottom, left on SheetContent. `showCloseButton` default true. Title required. Sheet is a Dialog underneath, so `open`/`onOpenChange` work the same way.

Files: `src/components/ui/sheet/sheet.tsx`, `types.ts` (`SheetProps`, `SheetTriggerProps`, `SheetCloseProps`, `SheetContentProps`, `SheetHeaderProps`, `SheetFooterProps`, `SheetTitleProps`, `SheetDescriptionProps`), `sheet.css`, `sheet.test.tsx`. Test: `npx vitest run src/components/ui/sheet/sheet.test.tsx`.

### sidebar

App sidebar with menu, groups, and collapse modes.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add sidebar
```

Or copy the folder `src/components/ui/sidebar/` from this repo.

Import: `from "@/components/ui/sidebar"`

Usage:

```tsx
<SidebarProvider>
  <Sidebar>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Main</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <HomeIcon />
                Dashboard
              </SidebarMenuButton>
              <SidebarMenuBadge>3</SidebarMenuBadge>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <SidebarInset>
    <main>Page content</main>
  </SidebarInset>
</SidebarProvider>
```

Variants:

- `variant`: `default`, `outline` (default: `default`)
- `size`: `default`, `sm`, `lg` (default: `default`)

Options:

Full shell renders fixed at the viewport edge: use it at app-layout level inside SidebarProvider. Sidebar props: `variant` (sidebar, floating, inset), `side` (left, right), `collapsible` (offcanvas, icon, none). SidebarMenuButton: `variant` (default, outline), `size` (default, sm, lg), `isActive`, `tooltip`, `render` for links. MenuButton requires the provider (useSidebar).

Files: `src/components/ui/sidebar/sidebar.tsx`, `types.ts` (`SidebarProps`, `SidebarContentProps`, `SidebarFooterProps`, `SidebarGroupProps`, `SidebarGroupActionProps`, `SidebarGroupContentProps`, `SidebarGroupLabelProps`, `SidebarHeaderProps`, `SidebarInputProps`, `SidebarInsetProps`, `SidebarMenuProps`, `SidebarMenuActionProps`, `SidebarMenuBadgeProps`, `SidebarMenuButtonProps`, `SidebarMenuItemProps`, `SidebarMenuSkeletonProps`, `SidebarMenuSubProps`, `SidebarMenuSubButtonProps`, `SidebarMenuSubItemProps`, `SidebarProviderProps`, `SidebarRailProps`, `SidebarSeparatorProps`, `SidebarTriggerProps`), `sidebar.css`, `sidebar.test.tsx`. Test: `npx vitest run src/components/ui/sidebar/sidebar.test.tsx`.

### skeleton

Gray loading placeholder block.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add skeleton
```

Or copy the folder `src/components/ui/skeleton/` from this repo.

Import: `from "@/components/ui/skeleton"`

Usage:

```tsx
<Skeleton className="h-4 w-3/4" />
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Presentational pulse block. Compose several Skeletons to mirror the real layout shape. No props beyond div attributes and className.

Files: `src/components/ui/skeleton/skeleton.tsx`, `types.ts` (`SkeletonProps`), `skeleton.css`, `skeleton.test.tsx`. Test: `npx vitest run src/components/ui/skeleton/skeleton.test.tsx`.

### slider

Range slider input.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add slider
```

Or copy the folder `src/components/ui/slider/` from this repo.

Import: `from "@/components/ui/slider"`

Usage:

```tsx
<Slider defaultValue={[40]} aria-label="Volume" />
<Slider defaultValue={[20, 80]} aria-label="Price range" />
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Values are arrays. `min`, `max`, `step`, `orientation` (horizontal, vertical), `disabled`. aria-label lands on the group element; the thumb is a hidden range input (role slider) with aria-valuenow. Arrow keys move the focused thumb.

Files: `src/components/ui/slider/slider.tsx`, `types.ts` (`SliderProps`), `slider.css`, `slider.test.tsx`. Test: `npx vitest run src/components/ui/slider/slider.test.tsx`.

### spinner

Loading spinner icon.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add spinner
```

Or copy the folder `src/components/ui/spinner/` from this repo.

Import: `from "@/components/ui/spinner"`

Usage:

```tsx
<Spinner />
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Lucide Loader2 icon with animate-spin, role="status", aria-label Loading. Size and color come from className (size-4 default, text-* color).

Files: `src/components/ui/spinner/spinner.tsx`, `types.ts` (`SpinnerProps`), `spinner.css`, `spinner.test.tsx`. Test: `npx vitest run src/components/ui/spinner/spinner.test.tsx`.

### switch

On/off toggle switch.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add switch
```

Or copy the folder `src/components/ui/switch/` from this repo.

Import: `from "@/components/ui/switch"`

Usage:

```tsx
<div className="flex items-center gap-2">
  <Switch id="notify" defaultChecked />
  <Label htmlFor="notify">Notifications</Label>
</div>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Props: `checked`, `defaultChecked`, `disabled`, `onCheckedChange(checked, details)`. Role switch with aria-checked.

Files: `src/components/ui/switch/switch.tsx`, `types.ts` (`SwitchProps`), `switch.css`, `switch.test.tsx`. Test: `npx vitest run src/components/ui/switch/switch.test.tsx`.

### table

Data table with header, body, and caption slots.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add table
```

Or copy the folder `src/components/ui/table/` from this repo.

Import: `from "@/components/ui/table"`

Usage:

```tsx
<Table>
  <TableCaption>Invoices</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV-001</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={2}>Total</TableCell>
    </TableRow>
  </TableFooter>
</Table>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Semantic table elements with data-slots. Right-align numbers with className="text-right". TableFooter for totals rows.

Files: `src/components/ui/table/table.tsx`, `types.ts` (`TableProps`, `TableHeaderProps`, `TableBodyProps`, `TableFooterProps`, `TableHeadProps`, `TableRowProps`, `TableCellProps`, `TableCaptionProps`), `table.css`, `table.test.tsx`. Test: `npx vitest run src/components/ui/table/table.test.tsx`.

### tabs

Tabbed panels.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add tabs
```

Or copy the folder `src/components/ui/tabs/` from this repo.

Import: `from "@/components/ui/tabs"`

Usage:

```tsx
<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Panel.</TabsContent>
</Tabs>
```

Variants:

- `variant`: `default`, `line` (default: `default`)

Options:

TabsList `variant`: default, line. Tabs `orientation`: horizontal, vertical. Triggers must sit inside TabsList. Closed panels stay mounted but hidden (check aria-selected in tests).

Files: `src/components/ui/tabs/tabs.tsx`, `types.ts` (`TabsProps`, `TabsListProps`, `TabsTriggerProps`, `TabsContentProps`), `tabs.css`, `tabs.test.tsx`. Test: `npx vitest run src/components/ui/tabs/tabs.test.tsx`.

### textarea

Multi-line text input.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add textarea
```

Or copy the folder `src/components/ui/textarea/` from this repo.

Import: `from "@/components/ui/textarea"`

Usage:

```tsx
<Textarea placeholder="Write your message…" rows={4} />
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Every native textarea prop passes through. aria-invalid styles the invalid state.

Files: `src/components/ui/textarea/textarea.tsx`, `types.ts` (`TextareaProps`), `textarea.css`, `textarea.test.tsx`. Test: `npx vitest run src/components/ui/textarea/textarea.test.tsx`.

### toast

Toast notifications with a toast manager.

Copy the folder `src/components/ui/toast/` from this repo. This component is custom to this repo and is not in the public registry.

Import: `from "@/components/ui/toast"`

Usage:

```tsx
<Toaster>
  <Button
    onClick={() =>
      toast.add({ type: "success", title: "Saved", description: "All done." })
    }
  >
    Save
  </Button>
</Toaster>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Wraps @base-ui/react/toast. Mount Toaster once at the app root. Fire toasts through the shared `toast` manager exported from the component, or your own createToastManager passed to Toaster's `toastManager` prop. `type`: success, info, warning, error, loading (drives the icon). Parts for custom renderers: ToastProvider, ToastPortal, ToastViewport, Toast, ToastContent, ToastTitle, ToastDescription, ToastAction, ToastClose.

Files: `src/components/ui/toast/toast.tsx`, `types.ts` (`ToasterProps`, `ToastProps`, `ToastActionProps`, `ToastCloseProps`, `ToastContentProps`, `ToastDescriptionProps`, `ToastPortalProps`, `ToastProviderProps`, `ToastTitleProps`, `ToastViewportProps`), `toast.css`, `toast.test.tsx`. Test: `npx vitest run src/components/ui/toast/toast.test.tsx`.

### toggle

Two-state pressed toggle button.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add toggle
```

Or copy the folder `src/components/ui/toggle/` from this repo.

Import: `from "@/components/ui/toggle"`

Usage:

```tsx
<Toggle aria-label="Bold" defaultPressed>
  <BoldIcon />
</Toggle>
```

Variants:

- `variant`: `default`, `outline` (default: `default`)
- `size`: `default`, `sm`, `lg` (default: `default`)

Options:

`variant`: default, outline. `size`: default, sm, lg. Variants appear only as classes (no data attributes). Props: `pressed`, `defaultPressed`, `onPressedChange(pressed, details)`, `disabled`. Role button with aria-pressed.

Files: `src/components/ui/toggle/toggle.tsx`, `types.ts` (`ToggleProps`), `toggle.css`, `toggle.test.tsx`. Test: `npx vitest run src/components/ui/toggle/toggle.test.tsx`.

### toggle-group

Group of toggle buttons, single or multiple selection.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add toggle-group
```

Or copy the folder `src/components/ui/toggle-group/` from this repo.

Import: `from "@/components/ui/toggle-group"`

Usage:

```tsx
<ToggleGroup defaultValue={["left"]} aria-label="Alignment">
  <ToggleGroupItem value="left" aria-label="Align left">Left</ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Align center">Center</ToggleGroupItem>
</ToggleGroup>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Single by default. `multiple` allows several pressed. Group `variant`/`size` flow to items through context (items also accept their own). `orientation`: horizontal, vertical. `spacing` number sets the gap token. Values are arrays.

Files: `src/components/ui/toggle-group/toggle-group.tsx`, `types.ts` (`ToggleGroupProps`, `ToggleGroupItemProps`), `toggle-group.css`, `toggle-group.test.tsx`. Test: `npx vitest run src/components/ui/toggle-group/toggle-group.test.tsx`.

### tooltip

Small hint text on hover or focus.

Install with the shadcn CLI in a project that has a `components.json` with style `base-nova`:

```bash
npx shadcn@latest add tooltip
```

Or copy the folder `src/components/ui/tooltip/` from this repo.

Import: `from "@/components/ui/tooltip"`

Usage:

```tsx
<TooltipProvider delay={0}>
  <Tooltip>
    <TooltipTrigger render={<Button size="sm" variant="outline" />}>
      Hover
    </TooltipTrigger>
    <TooltipContent>Hint text</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

Provider `delay` default 0 in this wrapper. Content takes positioner props: `side`, `align`, `sideOffset`, `alignOffset`. `defaultOpen` opens at mount (tests, demos).

Files: `src/components/ui/tooltip/tooltip.tsx`, `types.ts` (`TooltipProps`, `TooltipTriggerProps`, `TooltipContentProps`, `TooltipProviderProps`), `tooltip.css`, `tooltip.test.tsx`. Test: `npx vitest run src/components/ui/tooltip/tooltip.test.tsx`.

### trace

Assistant activity trace rows: reasoning, tool calls, sources.

Copy the folder `src/components/ui/trace/` from this repo. This component is custom to this repo and is not in the public registry.

Import: `from "@/components/ui/trace"`

Usage:

```tsx
<Trace>
  <TraceLine status="running">
    <TraceIcon>
      <SearchIcon />
    </TraceIcon>
    <TraceTitle>Read file</TraceTitle>
    <TraceDescription>src/App.tsx</TraceDescription>
  </TraceLine>
  <TraceCollapsible>
    <TraceCollapsibleTrigger>
      <TraceTitle>Fetched 3 sources</TraceTitle>
    </TraceCollapsibleTrigger>
    <TraceCollapsibleContent>
      <p>Detail text.</p>
    </TraceCollapsibleContent>
  </TraceCollapsible>
</Trace>
```

Variants:

No cva variants. Options are the native or Base UI props listed in types.ts.

Options:

TraceLine `status`: default, running, pending, error (data-status). TraceCollapsible wraps Collapsible: pass `defaultOpen`, or controlled `open` + `onOpenChange` (both required together). Assistant activity rows only: reasoning, tool calls, sources.

Files: `src/components/ui/trace/trace.tsx`, `types.ts` (`TraceProps`, `TraceLineProps`, `TraceIconProps`, `TraceTitleProps`, `TraceDescriptionProps`, `TraceCollapsibleProps`, `TraceCollapsibleTriggerProps`, `TraceCollapsibleContentProps`), `trace.css`, `trace.test.tsx`. Test: `npx vitest run src/components/ui/trace/trace.test.tsx`.

## 5. Folder structure and tests

```
src/components/ui/<name>/
  <name>.tsx       Component code. cva variants at the top. Header comment.
  index.ts         Barrel. "@/components/ui/<name>" resolves here.
  types.ts         Public prop types, derived with ComponentProps.
  <name>.css       Per-component CSS entry point and tokens.
  <name>.test.tsx  Unit tests with explanatory comments.
src/showcase/      Sample page demos. Section.tsx holds shared layout.
src/App.tsx        Sample page shell (theme toggle + sections).
src/App.test.tsx   Smoke test that renders the whole sample page.
src/test/setup.ts  jsdom mocks (matchMedia, observers, pointer capture).
docs/COMPONENTS.md This file.
AGENTS.md          AI agent guide and component index.
```

No-duplication rules used here:

- Prop types are derived in `types.ts` with `ComponentProps<typeof X>`. Change a signature and the type follows. Hand-written types exist only where a type does not come from a signature: ChartConfig, CarouselApi/Options/Plugin, NativeSelectProps, PaginationLinkProps.
- Showcase layout lives once in `src/showcase/Section.tsx` (Section, ComponentBlock, DemoRow).
- `cn` has one source: `src/lib/utils.ts` re-exports the `cn` package. Most component files import `{ cn }` from `"cn"` directly (upstream shadcn output). New code should import from `@/lib/utils`.
- Shared parts stay shared: Button variants feed PaginationLink, Calendar day buttons, AttachmentAction, and questionnaire actions through `buttonVariants`. Do not copy their class strings.

Responsive previews (sample page only):

The sample page opens with a Responsive preview section. It frames the whole gallery at three viewport widths: full width (desktop), 768px (tablet), and 375px (mobile). Frames are iframes, so Tailwind breakpoints (`sm:`, `md:`) respond to the frame width. A narrow div cannot do this. Each frame loads the app with `?embed=1&device=mobile|tablet|desktop`. Embed mode renders the same sections without the frames. Scroll inside a frame to browse all components at that width.

To review your own responsive changes, open the sample page at those widths or reuse the iframe pattern with your app URL.

Run tests:

```bash
npm test                                                   # all 63 component test files + App smoke test
npx vitest run src/components/ui/button/button.test.tsx    # one component
npm run build                                              # type check + production build
```

Test conventions (see any `<name>.test.tsx`):

- Arrange / Act / Assert comments in every test.
- Query by role and accessible name first. Use data-slot and class checks only for variant styling.
- userEvent for clicks, typing, and keyboard. fireEvent only for right-click (context menu) where userEvent has no direct API.
- jsdom limits to know: AvatarImage mounts only after a real image load, so tests assert the fallback state. Slider thumb is a hidden range input; query it with `{ hidden: true }`. ChartContainer supplies an initial dimension so charts render at size 0. Calendar needs `defaultMonth`; `selected` does not pick the displayed month. Closed overlay panels often stay mounted; assert `aria-expanded` or `aria-selected`, not text absence.

Add a test when you add a variant or fix behavior. Keep the test in the component folder.

## 6. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Cannot find module `@/components/ui/...` | Alias missing in Vite or tsconfig | Set both aliases as in 1.2 |
| Styles missing entirely | Tailwind v4 CSS not imported, or `@import` order changed | Keep `src/index.css` as in 1.3 and import it in `main.tsx` |
| Dark styles never apply | `.dark` class missing on `<html>` | Toggle the class as in 1.3; keep `@custom-variant dark` |
| `asChild` type errors | Radix habit | This stack is Base UI. Use `render={ <Button /> }` |
| Trigger renders a `<button>` inside a `<button>` | Button used as trigger without render merging | Pass the trigger children to the primitive and the element to `render` |
| Calendar opens on the wrong month | `selected` does not set the month | Pass `defaultMonth` |
| Combobox chips show no value prop | Chip takes no `value` prop | Put the label in children; control values on the Root |
| Overlay clipped by a parent | Parent has overflow hidden or transform | Portals escape overflow, but transforms create containing blocks for fixed parts. Move the trigger out |
| Icon oversized in Button | Size class on the icon | Components size icons. Use `data-icon` and no size class |
