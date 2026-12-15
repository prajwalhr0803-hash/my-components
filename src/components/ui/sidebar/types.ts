/**
 * sidebar — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger } from "./sidebar"

export type SidebarProps = ComponentProps<typeof Sidebar>
export type SidebarContentProps = ComponentProps<typeof SidebarContent>
export type SidebarFooterProps = ComponentProps<typeof SidebarFooter>
export type SidebarGroupProps = ComponentProps<typeof SidebarGroup>
export type SidebarGroupActionProps = ComponentProps<typeof SidebarGroupAction>
export type SidebarGroupContentProps = ComponentProps<typeof SidebarGroupContent>
export type SidebarGroupLabelProps = ComponentProps<typeof SidebarGroupLabel>
export type SidebarHeaderProps = ComponentProps<typeof SidebarHeader>
export type SidebarInputProps = ComponentProps<typeof SidebarInput>
export type SidebarInsetProps = ComponentProps<typeof SidebarInset>
export type SidebarMenuProps = ComponentProps<typeof SidebarMenu>
export type SidebarMenuActionProps = ComponentProps<typeof SidebarMenuAction>
export type SidebarMenuBadgeProps = ComponentProps<typeof SidebarMenuBadge>
export type SidebarMenuButtonProps = ComponentProps<typeof SidebarMenuButton>
export type SidebarMenuItemProps = ComponentProps<typeof SidebarMenuItem>
export type SidebarMenuSkeletonProps = ComponentProps<typeof SidebarMenuSkeleton>
export type SidebarMenuSubProps = ComponentProps<typeof SidebarMenuSub>
export type SidebarMenuSubButtonProps = ComponentProps<typeof SidebarMenuSubButton>
export type SidebarMenuSubItemProps = ComponentProps<typeof SidebarMenuSubItem>
export type SidebarProviderProps = ComponentProps<typeof SidebarProvider>
export type SidebarRailProps = ComponentProps<typeof SidebarRail>
export type SidebarSeparatorProps = ComponentProps<typeof SidebarSeparator>
export type SidebarTriggerProps = ComponentProps<typeof SidebarTrigger>
