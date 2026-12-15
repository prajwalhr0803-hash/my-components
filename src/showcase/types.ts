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

/** Props for one labelled row of variants inside a component block. */
export interface DemoRowProps {
  /** Row caption, for example "Variants" or "Sizes". */
  label?: string
  /** Demo elements laid out in a wrapping flex row. */
  children: ReactNode
}
