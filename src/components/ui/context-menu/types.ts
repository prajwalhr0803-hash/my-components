/**
 * context-menu — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuRadioItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuGroup, ContextMenuPortal, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuRadioGroup } from "./context-menu"

export type ContextMenuProps = ComponentProps<typeof ContextMenu>
export type ContextMenuTriggerProps = ComponentProps<typeof ContextMenuTrigger>
export type ContextMenuContentProps = ComponentProps<typeof ContextMenuContent>
export type ContextMenuItemProps = ComponentProps<typeof ContextMenuItem>
export type ContextMenuCheckboxItemProps = ComponentProps<typeof ContextMenuCheckboxItem>
export type ContextMenuRadioItemProps = ComponentProps<typeof ContextMenuRadioItem>
export type ContextMenuLabelProps = ComponentProps<typeof ContextMenuLabel>
export type ContextMenuSeparatorProps = ComponentProps<typeof ContextMenuSeparator>
export type ContextMenuShortcutProps = ComponentProps<typeof ContextMenuShortcut>
export type ContextMenuGroupProps = ComponentProps<typeof ContextMenuGroup>
export type ContextMenuPortalProps = ComponentProps<typeof ContextMenuPortal>
export type ContextMenuSubProps = ComponentProps<typeof ContextMenuSub>
export type ContextMenuSubContentProps = ComponentProps<typeof ContextMenuSubContent>
export type ContextMenuSubTriggerProps = ComponentProps<typeof ContextMenuSubTrigger>
export type ContextMenuRadioGroupProps = ComponentProps<typeof ContextMenuRadioGroup>
