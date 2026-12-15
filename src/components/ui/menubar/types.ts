/**
 * menubar — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Menubar, MenubarPortal, MenubarMenu, MenubarTrigger, MenubarContent, MenubarGroup, MenubarSeparator, MenubarLabel, MenubarItem, MenubarShortcut, MenubarCheckboxItem, MenubarRadioGroup, MenubarRadioItem, MenubarSub, MenubarSubTrigger, MenubarSubContent } from "./menubar"

export type MenubarProps = ComponentProps<typeof Menubar>
export type MenubarPortalProps = ComponentProps<typeof MenubarPortal>
export type MenubarMenuProps = ComponentProps<typeof MenubarMenu>
export type MenubarTriggerProps = ComponentProps<typeof MenubarTrigger>
export type MenubarContentProps = ComponentProps<typeof MenubarContent>
export type MenubarGroupProps = ComponentProps<typeof MenubarGroup>
export type MenubarSeparatorProps = ComponentProps<typeof MenubarSeparator>
export type MenubarLabelProps = ComponentProps<typeof MenubarLabel>
export type MenubarItemProps = ComponentProps<typeof MenubarItem>
export type MenubarShortcutProps = ComponentProps<typeof MenubarShortcut>
export type MenubarCheckboxItemProps = ComponentProps<typeof MenubarCheckboxItem>
export type MenubarRadioGroupProps = ComponentProps<typeof MenubarRadioGroup>
export type MenubarRadioItemProps = ComponentProps<typeof MenubarRadioItem>
export type MenubarSubProps = ComponentProps<typeof MenubarSub>
export type MenubarSubTriggerProps = ComponentProps<typeof MenubarSubTrigger>
export type MenubarSubContentProps = ComponentProps<typeof MenubarSubContent>
