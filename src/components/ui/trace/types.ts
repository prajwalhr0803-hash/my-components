/**
 * trace — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Trace, TraceLine, TraceIcon, TraceTitle, TraceDescription, TraceCollapsible, TraceCollapsibleTrigger, TraceCollapsibleContent } from "./trace"

export type TraceProps = ComponentProps<typeof Trace>
export type TraceLineProps = ComponentProps<typeof TraceLine>
export type TraceIconProps = ComponentProps<typeof TraceIcon>
export type TraceTitleProps = ComponentProps<typeof TraceTitle>
export type TraceDescriptionProps = ComponentProps<typeof TraceDescription>
export type TraceCollapsibleProps = ComponentProps<typeof TraceCollapsible>
export type TraceCollapsibleTriggerProps = ComponentProps<typeof TraceCollapsibleTrigger>
export type TraceCollapsibleContentProps = ComponentProps<typeof TraceCollapsibleContent>
