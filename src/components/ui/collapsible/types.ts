/**
 * collapsible — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Collapsible, CollapsibleTrigger, CollapsibleContent } from "./collapsible"

export type CollapsibleProps = ComponentProps<typeof Collapsible>
export type CollapsibleTriggerProps = ComponentProps<typeof CollapsibleTrigger>
export type CollapsibleContentProps = ComponentProps<typeof CollapsibleContent>
