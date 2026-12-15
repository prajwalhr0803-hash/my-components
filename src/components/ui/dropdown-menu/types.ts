/**
 * dropdown-menu — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { DropdownMenu, DropdownMenuPortal, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent } from "./dropdown-menu"

export type DropdownMenuProps = ComponentProps<typeof DropdownMenu>
export type DropdownMenuPortalProps = ComponentProps<typeof DropdownMenuPortal>
export type DropdownMenuTriggerProps = ComponentProps<typeof DropdownMenuTrigger>
export type DropdownMenuContentProps = ComponentProps<typeof DropdownMenuContent>
export type DropdownMenuGroupProps = ComponentProps<typeof DropdownMenuGroup>
export type DropdownMenuLabelProps = ComponentProps<typeof DropdownMenuLabel>
export type DropdownMenuItemProps = ComponentProps<typeof DropdownMenuItem>
export type DropdownMenuCheckboxItemProps = ComponentProps<typeof DropdownMenuCheckboxItem>
export type DropdownMenuRadioGroupProps = ComponentProps<typeof DropdownMenuRadioGroup>
export type DropdownMenuRadioItemProps = ComponentProps<typeof DropdownMenuRadioItem>
export type DropdownMenuSeparatorProps = ComponentProps<typeof DropdownMenuSeparator>
export type DropdownMenuShortcutProps = ComponentProps<typeof DropdownMenuShortcut>
export type DropdownMenuSubProps = ComponentProps<typeof DropdownMenuSub>
export type DropdownMenuSubTriggerProps = ComponentProps<typeof DropdownMenuSubTrigger>
export type DropdownMenuSubContentProps = ComponentProps<typeof DropdownMenuSubContent>
