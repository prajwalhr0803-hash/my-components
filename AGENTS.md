# Agent guide — UI component package

Canonical instructions for AI agents that build with these components. Read this file first. Component detail lives in `docs/COMPONENTS.md`. Prop types live in each folder's `types.ts`.

This file ships in the npm package. Keep the index table current when components or variants change. Verify variant values against the cva blocks in each `<name>.tsx`.

## Stack facts

- React 19 + TypeScript + Vite. Tailwind CSS v4 (CSS-first config in `src/index.css`).
- Primitives: Base UI (`@base-ui/react`). Not Radix. Custom triggers use `render`, never `asChild`.
- Icons: lucide-react. Style: shadcn `base-nova` (`components.json`).
- Styling helper: `cn()` from `@/lib/utils`, which re-exports the `cn` package.
- Tests: Vitest + Testing Library in jsdom. Run `npm test` before you finish.
- npm package: name `@prajwalraopersonal/my-ui`, source distribution. Consumers install with `npm i @prajwalraopersonal/my-ui`, import the theme with `@import "@prajwalraopersonal/my-ui/theme.css"`, and add `@source "../node_modules/@prajwalraopersonal/my-ui/src/components/ui"` to their CSS (path relative to their CSS file). Consumers import subpaths (`@prajwalraopersonal/my-ui/button`). Published component files must not use `@/` alias imports. Use relative imports (`../button/button`, `./use-mobile`). The `@` alias stays valid only inside this repo's showcase and App shell, which are not published.
- Base colors: neutral (default), slate, stone. Each has light and dark token blocks in `src/index.css`. Apply with `data-theme` on `<html>` or any wrapper. Dark needs the `.dark` class on the same element. Variables cascade, so scoped previews work.
- Brand theming: `src/showcase/brand.json` (`BrandConfig` in showcase types). Ingestion maps fields to CSS variables on a scope. `colors.primary` is required. Per-component theming: `src/showcase/comp.json` (`CompThemeConfig`). A composition layer validates values, then maps slices to props. Components never read JSON files by themselves.

## STRICT ANTI-SLOP UI & DESIGN CONSTRAINTS (mandatory)

You are strictly prohibited from generating generic AI-slop interfaces. LLMs default to the statistical median of Tailwind templates and SaaS boilerplates. Actively reject the overused colors, fonts, and visual clichés below. Exceptions need an explicit user DESIGN.md or brand specification that names the item.

### Banned typography

Do not use these fonts as primary UI or display typefaces:

- Default sans-serifs: Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, Nunito, Source Sans Pro.
- Generic neo-grotesques and geometric fallbacks: DM Sans, Work Sans, Plus Jakarta Sans, Outfit (without deliberate editorial pairing), system-ui / -apple-system as a lazy fallback for brand or marketing sites.
- Overused monospace defaults: Fira Code (for non-IDE marketing UIs), Courier New, generic monospace.
- Cliché editorial and display fonts: Playfair Display (especially paired with Montserrat or Lato), Merriweather, Oswald, Bebas Neue.

Typography rules:

- Never default to Tailwind `font-sans` without explicitly configuring intentional, distinctive font families in the theme config.
- Pair fonts with deliberate contrast. Example: an expressive serif or humanist grotesque for display headings, plus a crisp readable neo-grotesque or technical sans for UI body copy.

### Banned color palettes and effects

The AI SaaS purple/indigo default is banned:

- Banned hues as primary brand accents: Tailwind indigo-500 (#6366F1), indigo-600 (#4F46E5), violet-600 (#7C3AED), purple-600 (#9333EA), blue-600 (#2563EB).
- Banned gradients: purple-to-indigo, purple-to-pink, cyan-to-blue, and rainbow or iridescent AI-magic gradients on buttons, borders, or text (`bg-clip-text`).

Generic dark mode and cyberpunk slop is banned:

- Banned backgrounds: Tailwind slate-900 (#0F172A), slate-950 (#020617), gray-900 (#111827), or pure #000000 paired with #FFFFFF text.
- Banned neon accents: electric cyan (#00FFFF, cyan-400), neon magenta (#FF00FF, fuchsia-500), toxic lime (#00FF00, lime-400), glowing neon drop-shadows (`shadow-indigo-500/50`).
- Banned glows: radial background blur orbs (`blur-3xl` purple/blue blobs behind hero sections) and frosted glassmorphism (`backdrop-blur-md bg-white/10`) used purely as decoration.

Sterile light mode slop is banned:

- Banned surfaces: pure #FFFFFF backgrounds stacked with `bg-gray-50` (#F9FAFB) or `bg-slate-50` (#F8FAFC) cards and `border-gray-200` (#E5E7EB) outlines without tonal warmth or architectural hierarchy.
- Banned status badges: pastel pill badges (`bg-indigo-100 text-indigo-800`, `bg-emerald-100 text-emerald-800`) for generic New or AI-Powered tags.

### Banned layout and visual clichés

- No 3-card feature grids. Do not default to a symmetrical 3-column row of rounded cards (`rounded-xl`, `rounded-2xl`) with a pastel icon box, bold title, and two-line description.
- No sparkles, magic wands, robot heads, or brain icons to signify AI or smart features. This includes Sparkles icons and sparkle emoji in AI contexts.
- No soft diffuse drop shadows as the default depth cue. Avoid `shadow-lg` and `shadow-xl` on every container. Prefer crisp 1px structural borders, subtle surface value shifts, or intentional hard offset shadows. Overlay elevation keeps `shadow-md` at most in this package.

### Mandatory pre-output self-audit

Before you finalize any UI code, CSS, or design specification, verify all four checks:

1. Font check: Inter, Roboto, Poppins, and Open Sans are completely absent as primary typefaces.
2. Color check: indigo-*, purple-*, violet-*, and slate-900 are absent as primary brand or surface colors.
3. Gradient check: all multi-hue purple/blue/pink gradients and blurred background orbs are removed.
4. Intentionality check: you can state the specific design reference, era, or functional reason for the chosen palette and typeface. If you cannot state it, revise before outputting.

### This package intentional pairing (audit answer)

- Typeface: Fraunces Variable for display headings, Geist Variable for body and UI. Reference: editorial print serifs paired with a technical grotesque. Headings use `--font-heading` in `src/index.css`.
- Palette: warm neutral paper (`--background` is warm off-white, not pure white) with white cards, 1px warm borders, and near-black warm ink. Reference: print editorial surfaces with architectural hierarchy, not sterile SaaS white-on-gray.
- Accent discipline: brand demos use clay orange (`#9a3412`), never indigo, violet, purple, or blue-600 primaries.

## Folder pattern (every component)

```
src/components/ui/<name>/
  <name>.tsx       Component + cva variants + header comment. Imports ./<name>.css.
  index.ts         Barrel export. Import from "@/components/ui/<name>".
  types.ts         Public prop types derived with ComponentProps. Do not hand-copy prop lists.
  <name>.css       Per-component CSS tokens on the root data-slot.
  <name>.test.tsx  Unit tests with Arrange/Act/Assert comments.
```

- Import path: `@/components/ui/<name>` (barrel). Inside the folder, import `./<name>`.
- New shared types go in `types.ts`. New component CSS goes in `<name>.css`. Global theme tokens stay in `src/index.css` (`:root` and `.dark`).
- Comments: short active sentences. One idea per sentence. Explain why, then what.

## Hard rules

Styling and Tailwind:

- Use semantic tokens only: `bg-primary`, `text-muted-foreground`, `border-border`, `bg-muted`. Never raw palette classes such as `bg-blue-500` or `text-emerald-600` in new app code. (Editing a cva variant definition inside a component file is the one place raw values belong.)
- `className` is for layout and one-off overrides. It merges last through `cn()`. Prefer variant props and tokens first.
- No `space-x-*` or `space-y-*`. Use flex with `gap-*`. Vertical stack: `flex flex-col gap-*`.
- Equal width and height: use `size-*` (`size-10`), not `w-10 h-10`.
- Truncate with the `truncate` shorthand.
- No manual `dark:` color overrides when a token covers the need.
- Conditional classes with `cn()`. Never template-literal ternaries for classes.
- No manual z-index on overlay components. Dialog, Sheet, Popover, Select, and menus stack themselves.

Forms:

- Layout with FieldGroup + Field. Never raw div stacks with space-y or grid gap for form layout.
- Inside InputGroup use InputGroupInput or InputGroupTextarea only. Buttons inside inputs use InputGroupAddon.
- Option sets with 2-7 choices use ToggleGroup. Do not loop Button with manual active state.
- Group related checkboxes/radios with FieldSet + FieldLegend.
- Validation: `data-invalid` on Field, `aria-invalid` on the control. Disabled: `data-disabled` on Field, `disabled` on the control.

Composition:

- Items always inside their group: SelectItem in SelectGroup, DropdownMenuItem in DropdownMenuGroup, CommandItem in CommandGroup, TabsTrigger in TabsList.
- Dialog, Sheet, Drawer, and AlertDialog always need a Title part. Use `className="sr-only"` when hidden.
- Use full Card composition: CardHeader, CardTitle, CardDescription, CardContent, CardFooter. Do not dump everything in CardContent.
- Button has no loading prop. Compose Spinner + `data-icon` + `disabled`.
- Avatar always needs AvatarFallback.
- Use existing components before custom markup: Alert for callouts, Empty for empty states, Separator instead of hr or border-t divs, Skeleton for loading, Badge instead of styled spans, toast for notifications.
- Toast: mount Toaster once. Fire with the shared `toast.add({ type, title, description })` manager, or pass your own manager to Toaster.

Icons:

- Icons in Button take `data-icon="inline-start"` or `inline-end"`. No sizing classes on icons inside components; components size them.
- Pass icon objects (`icon={CheckIcon}` style props), not string keys. One icon library (lucide) per surface. One SVG, recolored per state with `currentColor`.

Chat:

- Compose chat primitives. MessageScroller owns scroll. Attachments use Attachment. Dividers and system notes use Marker. Assistant activity uses Trace. Never hand-roll bubble divs or a raw scroll container for chat.

Base UI specifics:

- Custom triggers: `render={ <Button /> }`. Anchor buttons: `nativeButton={false}` plus `render={ <a href="…" /> }`.
- Controlled overlays: `open`, `defaultOpen`, `onOpenChange` on the Root wrapper.
- PaginationLink renders role="button" on its anchor. Query it by button role in tests.

## Component index

Variant columns list cva values. Full options, snippets, and install commands are in `docs/COMPONENTS.md` (section 4, same alphabetical order).

| Component | Folder | Variants (cva) | Types | Test | First rule |
| --- | --- | --- | --- | --- | --- |
| accordion | `src/components/ui/accordion/` | - | `types.ts` | `accordion.test.tsx` | `value` on each item is required |
| alert | `src/components/ui/alert/` | variant: default, destructive | `types.ts` | `alert.test.tsx` | `variant` is `default` or `destructive` |
| alert-dialog | `src/components/ui/alert-dialog/` | - | `types.ts` | `alert-dialog.test.tsx` | Title is required for screen readers |
| aspect-ratio | `src/components/ui/aspect-ratio/` | - | `types.ts` | `aspect-ratio.test.tsx` | `ratio` is a required number (width / height) |
| attachment | `src/components/ui/attachment/` | size: default, sm, xs; orientation: horizontal, vertical; variant: icon, image | `types.ts` | `attachment.test.tsx` | `state`: idle, uploading, processing, error, done |
| avatar | `src/components/ui/avatar/` | - | `types.ts` | `avatar.test.tsx` | `size`: default, sm, lg |
| badge | `src/components/ui/badge/` | variant: default, secondary, destructive, outline, ghost, link | `types.ts` | `badge.test.tsx` | `variant`: default, secondary, destructive, outline, ghost, link |
| breadcrumb | `src/components/ui/breadcrumb/` | - | `types.ts` | `breadcrumb.test.tsx` | BreadcrumbPage sets aria-current automatically |
| bubble | `src/components/ui/bubble/` | variant: default, secondary, muted, tinted, outline, ghost, destructive; side: top, bottom; align: start, end | `types.ts` | `bubble.test.tsx` | `variant`: default, secondary, muted, tinted, outline, ghost, destructive |
| button | `src/components/ui/button/` | variant: default, outline, secondary, ghost, destructive, link; size: default, xs, sm, lg, icon, icon-xs, icon-sm, icon-lg | `types.ts` | `button.test.tsx` | `variant`: default, outline, secondary, ghost, destructive, link |
| button-group | `src/components/ui/button-group/` | orientation: horizontal, vertical | `types.ts` | `button-group.test.tsx` | `orientation`: horizontal, vertical |
| calendar | `src/components/ui/calendar/` | - | `types.ts` | `calendar.test.tsx` | Built on react-day-picker |
| card | `src/components/ui/card/` | - | `types.ts` | `card.test.tsx` | Use the full slot composition |
| carousel | `src/components/ui/carousel/` | - | `types.ts` | `carousel.test.tsx` | Built on Embla |
| chart | `src/components/ui/chart/` | - | `types.ts` | `chart.test.tsx` | Built on recharts |
| checkbox | `src/components/ui/checkbox/` | - | `types.ts` | `checkbox.test.tsx` | Props: `checked`, `defaultChecked`, `indeterminate`, `disabled`, `onCheckedChange(checked, details)` |
| code-block | `src/components/ui/code-block/` | variant: default, destructive; variant: default, added, removed, highlighted | `types.ts` | `code-block.test.tsx` | `variant`: default, destructive |
| collapsible | `src/components/ui/collapsible/` | - | `types.ts` | `collapsible.test.tsx` | Props: `open`, `defaultOpen`, `onOpenChange` |
| combobox | `src/components/ui/combobox/` | - | `types.ts` | `combobox.test.tsx` | Base UI combobox |
| command | `src/components/ui/command/` | - | `types.ts` | `command.test.tsx` | Built on cmdk |
| context-menu | `src/components/ui/context-menu/` | - | `types.ts` | `context-menu.test.tsx` | Opens on right-click (contextmenu event) |
| dialog | `src/components/ui/dialog/` | - | `types.ts` | `dialog.test.tsx` | DialogTitle is required for accessibility (use className="sr-only" when hidden) |
| direction | `src/components/ui/direction/` | - | `types.ts` | `direction.test.tsx` | Re-export of @base-ui/react/direction-provider |
| drawer | `src/components/ui/drawer/` | - | `types.ts` | `drawer.test.tsx` | `swipeDirection`: down (default), up, left, right |
| dropdown-menu | `src/components/ui/dropdown-menu/` | - | `types.ts` | `dropdown-menu.test.tsx` | Items go inside DropdownMenuGroup |
| empty | `src/components/ui/empty/` | variant: default, icon | `types.ts` | `empty.test.tsx` | EmptyMedia `variant`: default, icon |
| field | `src/components/ui/field/` | orientation: vertical, horizontal, responsive | `types.ts` | `field.test.tsx` | Field `orientation`: vertical, horizontal, responsive |
| hover-card | `src/components/ui/hover-card/` | - | `types.ts` | `hover-card.test.tsx` | Built on Base UI PreviewCard |
| input | `src/components/ui/input/` | - | `types.ts` | `input.test.tsx` | Every native input prop passes through |
| input-group | `src/components/ui/input-group/` | align: inline-start, inline-end, block-start, block-end; size: xs, sm, icon-xs, icon-sm | `types.ts` | `input-group.test.tsx` | Addon `align`: inline-start, inline-end, block-start, block-end |
| input-otp | `src/components/ui/input-otp/` | - | `types.ts` | `input-otp.test.tsx` | Built on input-otp |
| item | `src/components/ui/item/` | variant: default, outline, muted; size: default, sm, xs; variant: default, icon, image | `types.ts` | `item.test.tsx` | Item `variant`: default, outline, muted |
| kbd | `src/components/ui/kbd/` | - | `types.ts` | `kbd.test.tsx` | Plain presentational parts |
| label | `src/components/ui/label/` | - | `types.ts` | `label.test.tsx` | Native label element |
| marker | `src/components/ui/marker/` | variant: default, separator, border | `types.ts` | `marker.test.tsx` | `variant`: default, separator, border |
| menubar | `src/components/ui/menubar/` | - | `types.ts` | `menubar.test.tsx` | Built from DropdownMenu parts |
| message | `src/components/ui/message/` | - | `types.ts` | `message.test.tsx` | `align`: start, end on Message (sets data-align) |
| message-scroller | `src/components/ui/message-scroller/` | - | `types.ts` | `message-scroller.test.tsx` | From @shadcn/react/message-scroller |
| native-select | `src/components/ui/native-select/` | - | `types.ts` | `native-select.test.tsx` | `size`: sm, default (types.ts NativeSelectProps) |
| navigation-menu | `src/components/ui/navigation-menu/` | - | `types.ts` | `navigation-menu.test.tsx` | Root `align`: start, end (positioner) |
| pagination | `src/components/ui/pagination/` | - | `types.ts` | `pagination.test.tsx` | PaginationLink props live in types.ts (`isActive`, Button `size`, anchor props) |
| popover | `src/components/ui/popover/` | - | `types.ts` | `popover.test.tsx` | Content takes positioner props: `side`, `align`, `sideOffset`, `alignOffset` |
| progress | `src/components/ui/progress/` | - | `types.ts` | `progress.test.tsx` | `value` 0-100 |
| questionnaire | `src/components/ui/questionnaire/` | - | `types.ts` | `questionnaire.test.tsx` | From @shadcn/react/questionnaire |
| radio-group | `src/components/ui/radio-group/` | - | `types.ts` | `radio-group.test.tsx` | Props: `value`, `defaultValue`, `onValueChange(value, details)`, `disabled` |
| resizable | `src/components/ui/resizable/` | - | `types.ts` | `resizable.test.tsx` | Built on react-resizable-panels |
| scroll-area | `src/components/ui/scroll-area/` | - | `types.ts` | `scroll-area.test.tsx` | Vertical by default |
| select | `src/components/ui/select/` | - | `types.ts` | `select.test.tsx` | Items must sit inside SelectGroup when grouped (SelectItem → SelectGroup) |
| separator | `src/components/ui/separator/` | - | `types.ts` | `separator.test.tsx` | `orientation`: horizontal (default), vertical |
| sheet | `src/components/ui/sheet/` | - | `types.ts` | `sheet.test.tsx` | `side`: top, right, bottom, left on SheetContent |
| sidebar | `src/components/ui/sidebar/` | variant: default, outline; size: default, sm, lg | `types.ts` | `sidebar.test.tsx` | Full shell renders fixed at the viewport edge: use it at app-layout level inside SidebarProvider |
| skeleton | `src/components/ui/skeleton/` | - | `types.ts` | `skeleton.test.tsx` | Presentational pulse block |
| slider | `src/components/ui/slider/` | - | `types.ts` | `slider.test.tsx` | Values are arrays |
| spinner | `src/components/ui/spinner/` | - | `types.ts` | `spinner.test.tsx` | Lucide Loader2 icon with animate-spin, role="status", aria-label Loading |
| switch | `src/components/ui/switch/` | - | `types.ts` | `switch.test.tsx` | Props: `checked`, `defaultChecked`, `disabled`, `onCheckedChange(checked, details)` |
| table | `src/components/ui/table/` | - | `types.ts` | `table.test.tsx` | Semantic table elements with data-slots |
| tabs | `src/components/ui/tabs/` | variant: default, line | `types.ts` | `tabs.test.tsx` | TabsList `variant`: default, line |
| textarea | `src/components/ui/textarea/` | - | `types.ts` | `textarea.test.tsx` | Every native textarea prop passes through |
| toast | `src/components/ui/toast/` | - | `types.ts` | `toast.test.tsx` | Wraps @base-ui/react/toast |
| toggle | `src/components/ui/toggle/` | variant: default, outline; size: default, sm, lg | `types.ts` | `toggle.test.tsx` | `variant`: default, outline |
| toggle-group | `src/components/ui/toggle-group/` | - | `types.ts` | `toggle-group.test.tsx` | Single by default |
| tooltip | `src/components/ui/tooltip/` | - | `types.ts` | `tooltip.test.tsx` | Provider `delay` default 0 in this wrapper |
| trace | `src/components/ui/trace/` | - | `types.ts` | `trace.test.tsx` | TraceLine `status`: default, running, pending, error (data-status) |

## Workflows

Add or change a variant:

1. Edit the cva object in `<name>/<name>.tsx`. Types follow through `types.ts`.
2. Add a showcase row in the matching `src/showcase/*Showcase.tsx` block.
3. Add a test in `<name>/<name>.test.tsx` that asserts the new classes or attributes.
4. Update the variant list in this file and in `docs/COMPONENTS.md`.

Add a component:

1. Create `src/components/ui/<name>/` with the five files from the folder pattern.
2. Reuse shared parts (Button, Separator, cn). Do not copy variant class strings into the new file.
3. Add a showcase block. Add tests. Add rows to both docs.

Change the theme:

1. Edit token values in `src/index.css` (`:root` and `.dark`) only.
2. Radius: edit `--radius`. Every corner follows through the `--radius-*` scale.
3. Component CSS: edit `--ui-<name>-*` tokens in `<name>.css` or override them in app CSS.

Verify before you finish:

```bash
npm test        # all component tests + App smoke test
npm run build   # tsc + vite build
```

One component only: `npx vitest run src/components/ui/<name>/<name>.test.tsx`.

jsdom notes:

- AvatarImage mounts only after image load. Assert AvatarFallback in tests.
- Slider thumb is a hidden range input. Query with `hidden: true`.
- Calendar: pass `defaultMonth`. `selected` alone does not set the displayed month.
- Closed overlay content may stay mounted. Assert aria attributes, not absence of text.
- Responsive checks use real viewport widths. The sample page frames the gallery at 768px (tablet) and 375px (mobile) with iframes (`src/showcase/ResponsiveShowcase.tsx`, embed mode in `src/App.tsx`). Media queries respond to iframe width. A narrow div does not trigger breakpoints. Test layout changes at 375px and 768px in a browser.
