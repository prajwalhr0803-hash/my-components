/**
 * tooltip — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "./tooltip"

export type TooltipProps = ComponentProps<typeof Tooltip>
export type TooltipTriggerProps = ComponentProps<typeof TooltipTrigger>
export type TooltipContentProps = ComponentProps<typeof TooltipContent>
export type TooltipProviderProps = ComponentProps<typeof TooltipProvider>
