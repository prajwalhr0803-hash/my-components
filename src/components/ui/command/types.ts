/**
 * command — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator } from "./command"

export type CommandProps = ComponentProps<typeof Command>
export type CommandDialogProps = ComponentProps<typeof CommandDialog>
export type CommandInputProps = ComponentProps<typeof CommandInput>
export type CommandListProps = ComponentProps<typeof CommandList>
export type CommandEmptyProps = ComponentProps<typeof CommandEmpty>
export type CommandGroupProps = ComponentProps<typeof CommandGroup>
export type CommandItemProps = ComponentProps<typeof CommandItem>
export type CommandShortcutProps = ComponentProps<typeof CommandShortcut>
export type CommandSeparatorProps = ComponentProps<typeof CommandSeparator>
