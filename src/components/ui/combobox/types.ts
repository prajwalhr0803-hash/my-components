/**
 * combobox — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Combobox, ComboboxInput, ComboboxContent, ComboboxList, ComboboxItem, ComboboxGroup, ComboboxLabel, ComboboxCollection, ComboboxEmpty, ComboboxSeparator, ComboboxChips, ComboboxChip, ComboboxChipsInput, ComboboxTrigger, ComboboxValue } from "./combobox"

export type ComboboxProps = ComponentProps<typeof Combobox>
export type ComboboxInputProps = ComponentProps<typeof ComboboxInput>
export type ComboboxContentProps = ComponentProps<typeof ComboboxContent>
export type ComboboxListProps = ComponentProps<typeof ComboboxList>
export type ComboboxItemProps = ComponentProps<typeof ComboboxItem>
export type ComboboxGroupProps = ComponentProps<typeof ComboboxGroup>
export type ComboboxLabelProps = ComponentProps<typeof ComboboxLabel>
export type ComboboxCollectionProps = ComponentProps<typeof ComboboxCollection>
export type ComboboxEmptyProps = ComponentProps<typeof ComboboxEmpty>
export type ComboboxSeparatorProps = ComponentProps<typeof ComboboxSeparator>
export type ComboboxChipsProps = ComponentProps<typeof ComboboxChips>
export type ComboboxChipProps = ComponentProps<typeof ComboboxChip>
export type ComboboxChipsInputProps = ComponentProps<typeof ComboboxChipsInput>
export type ComboboxTriggerProps = ComponentProps<typeof ComboboxTrigger>
export type ComboboxValueProps = ComponentProps<typeof ComboboxValue>
