/**
 * hover-card — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { HoverCard, HoverCardTrigger, HoverCardContent } from "./hover-card"

export type HoverCardProps = ComponentProps<typeof HoverCard>
export type HoverCardTriggerProps = ComponentProps<typeof HoverCardTrigger>
export type HoverCardContentProps = ComponentProps<typeof HoverCardContent>
