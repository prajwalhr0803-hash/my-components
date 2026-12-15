/**
 * popover — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "./popover"

export type PopoverProps = ComponentProps<typeof Popover>
export type PopoverContentProps = ComponentProps<typeof PopoverContent>
export type PopoverDescriptionProps = ComponentProps<typeof PopoverDescription>
export type PopoverHeaderProps = ComponentProps<typeof PopoverHeader>
export type PopoverTitleProps = ComponentProps<typeof PopoverTitle>
export type PopoverTriggerProps = ComponentProps<typeof PopoverTrigger>
