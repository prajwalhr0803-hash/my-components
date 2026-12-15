/**
 * bubble — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { BubbleGroup, Bubble, BubbleContent, BubbleReactions } from "./bubble"

export type BubbleGroupProps = ComponentProps<typeof BubbleGroup>
export type BubbleProps = ComponentProps<typeof Bubble>
export type BubbleContentProps = ComponentProps<typeof BubbleContent>
export type BubbleReactionsProps = ComponentProps<typeof BubbleReactions>
