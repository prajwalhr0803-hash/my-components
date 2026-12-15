/**
 * scroll-area — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { ScrollArea, ScrollBar } from "./scroll-area"

export type ScrollAreaProps = ComponentProps<typeof ScrollArea>
export type ScrollBarProps = ComponentProps<typeof ScrollBar>
