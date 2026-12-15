/**
 * chart — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"
import type * as React from "react"

import type { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle } from "./chart"

export type ChartContainerProps = ComponentProps<typeof ChartContainer>
export type ChartTooltipProps = ComponentProps<typeof ChartTooltip>
export type ChartTooltipContentProps = ComponentProps<typeof ChartTooltipContent>
export type ChartLegendProps = ComponentProps<typeof ChartLegend>
export type ChartLegendContentProps = ComponentProps<typeof ChartLegendContent>
export type ChartStyleProps = ComponentProps<typeof ChartStyle>

// Chart data config. Each series key maps to a label, an optional icon,
// and either one color or one color per theme (light/dark).
export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<"light" | "dark", string> }
  )
>
