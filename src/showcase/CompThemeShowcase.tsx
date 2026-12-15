/**
 * Per-component theming demo: comp.json ingestion.
 *
 * comp.json (next to this file) holds one slice per component:
 * button, badge, card, and input. This section ingests it in three
 * steps:
 * 1. Read the JSON text from the editor.
 * 2. Parse it and validate variant and size values against the
 *    allowed lists. Invalid values block the whole apply.
 * 3. Map each slice to props at the usage site: variant and size
 *    props, borderRadius style, and className overrides.
 *
 * Honest scope: components do not read comp.json by themselves.
 * Your app composition layer reads the config once and passes the
 * values down, exactly as this preview does. This demo is that
 * composition layer, kept in one place.
 */
import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import compJson from "./comp.json"
import { parseJsonConfig } from "./parseJson"
import { ComponentBlock, DemoRow, Section } from "./Section"
import type { CompThemeConfig } from "./types"

// Default config from comp.json. The cast narrows the inferred JSON type.
const DEFAULT_COMP = compJson as unknown as CompThemeConfig

// Allowed values mirror the cva groups in button.tsx and badge.tsx.
const BUTTON_VARIANTS = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const
const BUTTON_SIZES = ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"] as const
const BADGE_VARIANTS = ["default", "secondary", "destructive", "outline", "ghost", "link"] as const

type Allowed<T extends readonly string[]> = T[number]

/**
 * Validate one optional value against an allow list.
 * Returns an error string, or null when the value is absent or allowed.
 */
function validateAllowed(
  label: string,
  value: string | undefined,
  allowed: readonly string[]
): string | null {
  if (value === undefined) return null
  if ((allowed as readonly string[]).includes(value)) return null
  return `${label} "${value}" is not allowed. Use one of: ${allowed.join(", ")}.`
}

export function CompThemeShowcase() {
  const [text, setText] = useState(() => JSON.stringify(DEFAULT_COMP, null, 2))
  const [config, setConfig] = useState<CompThemeConfig>(DEFAULT_COMP)
  const [error, setError] = useState<string | null>(null)

  // Parse, validate every slice, then apply. Any failure keeps the
  // previous config in the preview.
  function applyComp() {
    const parsed = parseJsonConfig<CompThemeConfig>(text)
    if (!parsed.ok) {
      setError(`Could not parse comp.json: ${parsed.error}`)
      return
    }
    const value = parsed.value
    const errors = [
      validateAllowed("button.variant", value.button?.variant, BUTTON_VARIANTS),
      validateAllowed("button.size", value.button?.size, BUTTON_SIZES),
      validateAllowed("badge.variant", value.badge?.variant, BADGE_VARIANTS),
    ].filter((entry): entry is string => entry !== null)
    if (errors.length > 0) {
      setError(errors.join(" "))
      return
    }
    setConfig(value)
    setError(null)
  }

  // Reload the shipped comp.json into the editor and preview.
  function reloadDefault() {
    setText(JSON.stringify(DEFAULT_COMP, null, 2))
    setConfig(DEFAULT_COMP)
    setError(null)
  }

  return (
    <Section
      id="comp-theme"
      title="Per-component theming (comp.json)"
      description="Edit comp.json to restyle individual components. Each slice maps to props at the usage site in this demo."
    >
      <ComponentBlock title="comp.json ingestion">
        <DemoRow label="Editor">
          <div className="flex w-full max-w-xl flex-col gap-3">
            <Textarea
              aria-label="comp.json editor"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={10}
              spellCheck={false}
              className="font-mono text-xs"
            />
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={applyComp}>Apply comp.json</Button>
              <Button size="sm" variant="outline" onClick={reloadDefault}>
                Reload comp.json
              </Button>
            </div>
            {error ? (
              <p role="alert" className="text-sm text-destructive">{error}</p>
            ) : null}
          </div>
        </DemoRow>
        <DemoRow label="Preview">
          <div className="flex w-full max-w-xl flex-wrap items-start gap-4">
            <Button
              variant={(config.button?.variant as Allowed<typeof BUTTON_VARIANTS> | undefined) ?? "default"}
              size={(config.button?.size as Allowed<typeof BUTTON_SIZES> | undefined) ?? "default"}
              className={config.button?.className || undefined}
              style={config.button?.radius ? { borderRadius: config.button.radius } : undefined}
            >
              Comp button
            </Button>
            <Badge variant={(config.badge?.variant as Allowed<typeof BADGE_VARIANTS> | undefined) ?? "default"}>
              Comp badge
            </Badge>
            <Card className={`w-56 ${config.card?.className ?? ""}`}>
              <CardHeader>
                <CardTitle>Comp card</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Card className comes from comp.json.</p>
              </CardContent>
            </Card>
            <Input
              placeholder="Comp input"
              className={`w-56 ${config.input?.className ?? ""}`}
            />
          </div>
        </DemoRow>
        <p className="max-w-2xl text-sm text-muted-foreground text-pretty">
          Default file: src/showcase/comp.json. Button variant and size, badge
          variant, optional radius, and className overrides per component.
          Add slices for more components in your app the same way.
        </p>
      </ComponentBlock>
    </Section>
  )
}
