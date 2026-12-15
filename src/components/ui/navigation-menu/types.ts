/**
 * navigation-menu — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuPositioner } from "./navigation-menu"

export type NavigationMenuProps = ComponentProps<typeof NavigationMenu>
export type NavigationMenuContentProps = ComponentProps<typeof NavigationMenuContent>
export type NavigationMenuIndicatorProps = ComponentProps<typeof NavigationMenuIndicator>
export type NavigationMenuItemProps = ComponentProps<typeof NavigationMenuItem>
export type NavigationMenuLinkProps = ComponentProps<typeof NavigationMenuLink>
export type NavigationMenuListProps = ComponentProps<typeof NavigationMenuList>
export type NavigationMenuTriggerProps = ComponentProps<typeof NavigationMenuTrigger>
export type NavigationMenuPositionerProps = ComponentProps<typeof NavigationMenuPositioner>
