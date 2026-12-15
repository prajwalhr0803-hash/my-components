/**
 * Base color theme demos: neutral, slate, and stone in light and dark.
 *
 * Token sets live in src/index.css:
 * - neutral is the default :root (light) and .dark token blocks.
 * - slate and stone use [data-theme] attribute blocks.
 * - dark slate and stone use .dark[data-theme] blocks.
 *
 * CSS variables set on an element cascade to descendants. A preview
 * cell sets data-theme (and the dark class) on itself. Components
 * inside read the scoped variables. The page preview needs no reload.
 *
 * Apply buttons set data-theme on <html> through App state. The whole
 * page then switches base color in both light and dark mode.
 */
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ComponentBlock, DemoRow, Section } from "./Section"
import type { BaseColorId, ThemeShowcaseProps } from "./types"

const BASE_COLORS: { id: BaseColorId; label: string; note: string }[] = [
  { id: "neutral", label: "Neutral", note: "Pure gray. The default in index.css." },
  { id: "slate", label: "Slate", note: "Cool blue-gray." },
  { id: "stone", label: "Stone", note: "Warm gray." },
]

/** One scoped light or dark preview cell for a base color. */
function ThemeCell({ colorId, label, dark }: { colorId: BaseColorId; label: string; dark: boolean }) {
  return (
    <div
      data-theme={colorId}
      className={
        dark
          ? "dark w-64 rounded-lg border bg-background p-3 text-foreground"
          : "w-64 rounded-lg border bg-background p-3 text-foreground"
      }
    >
      <p className="mb-3 text-xs font-medium tracking-wide uppercase">
        {label} — {dark ? "Dark" : "Light"}
      </p>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm">Primary</Button>
          <Badge variant="secondary">Badge</Badge>
        </div>
        <Progress value={60} />
      </div>
    </div>
  )
}

export function ThemeShowcase({ activeBaseColor, onApplyBaseColor }: ThemeShowcaseProps) {
  return (
    <Section
      id="theme"
      title="Themes and branding"
      description="Three base colors, each in light and dark mode. Apply one to the whole page, or scope it to a subtree with data-theme."
    >
      <ComponentBlock title="Base colors">
        <DemoRow label="Apply to the whole page">
          {BASE_COLORS.map((color) => (
            <Button
              key={color.id}
              size="sm"
              variant={activeBaseColor === color.id ? "default" : "outline"}
              aria-pressed={activeBaseColor === color.id}
              onClick={() => onApplyBaseColor(color.id)}
            >
              Apply {color.label}
            </Button>
          ))}
          <span className="text-sm text-muted-foreground">
            Page theme: {activeBaseColor} (html data-theme)
          </span>
        </DemoRow>
        {BASE_COLORS.map((color) => (
          <DemoRow key={color.id} label={`${color.label} — ${color.note}`}>
            <ThemeCell colorId={color.id} label={color.label} dark={false} />
            <ThemeCell colorId={color.id} label={color.label} dark={true} />
          </DemoRow>
        ))}
        <p className="max-w-2xl text-sm text-muted-foreground text-pretty">
          Custom base color: copy a token block in src/index.css, rename the
          selector to your own data-theme value, and set your token values.
          Components need no changes. Tokens cascade to every descendant.
        </p>
      </ComponentBlock>
    </Section>
  )
}
