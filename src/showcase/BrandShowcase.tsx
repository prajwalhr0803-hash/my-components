/**
 * Brand theming demo: brand.json ingestion.
 *
 * brand.json (next to this file) defines brand tokens: colors, radius,
 * and font. This section ingests it in three steps:
 * 1. Read the JSON text from the editor (or a preset button).
 * 2. Parse and validate it. Errors show inline. Nothing applies.
 * 3. Map fields to CSS custom properties on the preview scope.
 *
 * CSS variables inherit, so components inside the preview scope use
 * brand tokens. The rest of the page keeps the active base theme.
 * In a real app, fetch brand.json at startup and apply the same
 * mapping on a wrapper element or on :root.
 */
import { useState, type CSSProperties } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress, ProgressLabel } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import brandJson from "./brand.json"
import { parseJsonConfig } from "./parseJson"
import { ComponentBlock, DemoRow, Section } from "./Section"
import type { BrandConfig } from "./types"

// Default brand from brand.json. The cast narrows the inferred JSON type.
const DEFAULT_BRAND = brandJson as unknown as BrandConfig

// Second preset, defined in code. It proves ingestion is data-driven.
const FOREST_BRAND: BrandConfig = {
  name: "Forest Brand",
  colors: {
    primary: "#15803d",
    primaryForeground: "#ffffff",
    background: "#f0fdf4",
    foreground: "#14532d",
    accent: "#bbf7d0",
    border: "#86efac",
    ring: "#16a34a",
  },
  radius: "0.25rem",
  font: "'Fraunces Variable', Georgia, serif",
}

/**
 * Map brand fields to CSS custom properties for the preview scope.
 * Only fields present in the brand are written. Missing fields fall
 * back to the page theme tokens.
 */
function brandStyle(brand: BrandConfig): CSSProperties {
  const style: Record<string, string> = {}
  if (brand.colors.primary) style["--primary"] = brand.colors.primary
  if (brand.colors.primaryForeground) style["--primary-foreground"] = brand.colors.primaryForeground
  if (brand.colors.background) style["--background"] = brand.colors.background
  if (brand.colors.foreground) style["--foreground"] = brand.colors.foreground
  if (brand.colors.accent) style["--accent"] = brand.colors.accent
  if (brand.colors.border) style["--border"] = brand.colors.border
  if (brand.colors.ring) style["--ring"] = brand.colors.ring
  if (brand.radius) style["--radius"] = brand.radius
  if (brand.font) style["--font-sans"] = brand.font
  return style as CSSProperties
}

export function BrandShowcase() {
  const [text, setText] = useState(() => JSON.stringify(DEFAULT_BRAND, null, 2))
  const [brand, setBrand] = useState<BrandConfig>(DEFAULT_BRAND)
  const [error, setError] = useState<string | null>(null)

  // Parse, validate the one required field, then apply. Any failure
  // keeps the previous brand in the preview.
  function applyBrand() {
    const parsed = parseJsonConfig<BrandConfig>(text)
    if (!parsed.ok) {
      setError(`Could not parse brand.json: ${parsed.error}`)
      return
    }
    if (!parsed.value.colors?.primary) {
      setError("brand.json needs colors.primary. Nothing was applied.")
      return
    }
    setBrand(parsed.value)
    setError(null)
  }

  // Load a preset into both the editor text and the preview.
  function loadPreset(preset: BrandConfig) {
    setText(JSON.stringify(preset, null, 2))
    setBrand(preset)
    setError(null)
  }

  return (
    <Section
      id="brand"
      title="Brand theming (brand.json)"
      description="Edit brand.json, apply it, and watch the preview scope take the brand tokens. The rest of the page is unchanged."
    >
      <ComponentBlock title="brand.json ingestion">
        <DemoRow label="Editor">
          <div className="flex w-full max-w-xl flex-col gap-3">
            <Textarea
              aria-label="brand.json editor"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={10}
              spellCheck={false}
              className="font-mono text-xs"
            />
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={applyBrand}>Apply brand</Button>
              <Button size="sm" variant="outline" onClick={() => loadPreset(DEFAULT_BRAND)}>
                Load brand.json
              </Button>
              <Button size="sm" variant="outline" onClick={() => loadPreset(FOREST_BRAND)}>
                Load forest preset
              </Button>
            </div>
            {error ? (
              <p role="alert" className="text-sm text-destructive">{error}</p>
            ) : null}
          </div>
        </DemoRow>
        <DemoRow label={`Preview scope — ${brand.name ?? "Unnamed brand"}`}>
          <div
            data-brand-preview=""
            style={brandStyle(brand)}
            className="flex w-full max-w-xl flex-wrap items-start gap-4 rounded-lg border bg-background p-4 text-foreground"
          >
            <Button>Brand primary</Button>
            <Badge>Brand badge</Badge>
            <Card className="w-56">
              <CardHeader>
                <CardTitle>{brand.name ?? "Brand card"}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Card inside the brand scope.</p>
              </CardContent>
            </Card>
            <div className="flex w-56 flex-col gap-3">
              <Input placeholder="Brand input" />
              <Progress value={60}>
                <ProgressLabel>Brand progress</ProgressLabel>
              </Progress>
            </div>
          </div>
        </DemoRow>
        <p className="max-w-2xl text-sm text-muted-foreground text-pretty">
          Default file: src/showcase/brand.json. Required field: colors.primary.
          Optional fields override background, foreground, accent, border, ring,
          radius, and font when present.
        </p>
      </ComponentBlock>
    </Section>
  )
}
