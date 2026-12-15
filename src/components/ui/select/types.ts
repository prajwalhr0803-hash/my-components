/**
 * select — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue } from "./select"

export type SelectProps = ComponentProps<typeof Select>
export type SelectContentProps = ComponentProps<typeof SelectContent>
export type SelectGroupProps = ComponentProps<typeof SelectGroup>
export type SelectItemProps = ComponentProps<typeof SelectItem>
export type SelectLabelProps = ComponentProps<typeof SelectLabel>
export type SelectScrollDownButtonProps = ComponentProps<typeof SelectScrollDownButton>
export type SelectScrollUpButtonProps = ComponentProps<typeof SelectScrollUpButton>
export type SelectSeparatorProps = ComponentProps<typeof SelectSeparator>
export type SelectTriggerProps = ComponentProps<typeof SelectTrigger>
export type SelectValueProps = ComponentProps<typeof SelectValue>
