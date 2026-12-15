/**
 * toggle-group — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { ToggleGroup, ToggleGroupItem } from "./toggle-group"

export type ToggleGroupProps = ComponentProps<typeof ToggleGroup>
export type ToggleGroupItemProps = ComponentProps<typeof ToggleGroupItem>
