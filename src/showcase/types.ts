/**
 * Showcase types.
 *
 * Interfaces for the shared sample-page layout pieces. Component prop
 * types live in each component folder under types.ts. These two types
 * are only for the sample page shell in src/showcase.
 */
import type { ReactNode } from "react"

/** Props for one top-level sample page section (Actions, Forms, ...). */
export interface SectionProps {
  /** Anchor id. Nav links in App.tsx point to this id. */
  id: string
  /** Section heading text. */
  title: string
  /** Optional one-line explanation under the heading. */
  description?: string
  /** Component demos inside the section. */
  children: ReactNode
}

/** Props for one named component block inside a section. */
export interface ComponentBlockProps {
  /** Component name heading, for example "Button". */
  title: string
  /** Variant rows and customization demos for the component. */
  children: ReactNode
}

/** Props for one device frame in the responsive preview section. */
export interface DeviceFrameProps {
  /** Frame name shown in the frame header, for example "Mobile". */
  label: string
  /** Human viewport label, for example "375px viewport". */
  viewportLabel: string
  /** Iframe width in CSS pixels. Null means full width (desktop). */
  width: number | null
  /** Frame URL. Always this app in embed mode (?embed=1). */
  src: string
  /** Small icon next to the label. */
  icon: ReactNode
}

/** Base color ids. Each id has light and dark token sets in index.css. */
export type BaseColorId = "neutral" | "slate" | "stone"

/** Props for the base color theme section. App owns the page theme. */
export interface ThemeShowcaseProps {
  /** Currently applied base color on the page (html data-theme). */
  activeBaseColor: BaseColorId
  /** Apply a base color to the whole page. */
  onApplyBaseColor: (color: BaseColorId) => void
}

/** Brand colors in brand.json. Values are CSS color strings. */
export interface BrandColors {
  primary: string
  primaryForeground?: string
  background?: string
  foreground?: string
  accent?: string
  border?: string
  ring?: string
}

/** Brand config ingested from brand.json. See brand.json in this folder. */
export interface BrandConfig {
  name?: string
  colors: BrandColors
  radius?: string
  font?: string
}

/** Button slice of comp.json. Variant and size must be valid Button values. */
export interface CompButtonConfig {
  variant?: string
  size?: string
  radius?: string
  className?: string
}

/** Badge slice of comp.json. Variant must be a valid Badge variant. */
export interface CompBadgeConfig {
  variant?: string
}

/** Card slice of comp.json. */
export interface CompCardConfig {
  className?: string
}

/** Input slice of comp.json. */
export interface CompInputConfig {
  className?: string
}

/** Per-component theme config ingested from comp.json. See comp.json here. */
export interface CompThemeConfig {
  button?: CompButtonConfig
  badge?: CompBadgeConfig
  card?: CompCardConfig
  input?: CompInputConfig
}

/** Props for one labelled row of variants inside a component block. */
export interface DemoRowProps {
  /** Row caption, for example "Variants" or "Sizes". */
  label?: string
  /** Demo elements laid out in a wrapping flex row. */
  children: ReactNode
}
