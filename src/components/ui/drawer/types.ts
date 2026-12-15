/**
 * drawer — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Drawer, DrawerPortal, DrawerOverlay, DrawerSwipeHandle, DrawerTrigger, DrawerClose, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription } from "./drawer"

export type DrawerProps = ComponentProps<typeof Drawer>
export type DrawerPortalProps = ComponentProps<typeof DrawerPortal>
export type DrawerOverlayProps = ComponentProps<typeof DrawerOverlay>
export type DrawerSwipeHandleProps = ComponentProps<typeof DrawerSwipeHandle>
export type DrawerTriggerProps = ComponentProps<typeof DrawerTrigger>
export type DrawerCloseProps = ComponentProps<typeof DrawerClose>
export type DrawerContentProps = ComponentProps<typeof DrawerContent>
export type DrawerHeaderProps = ComponentProps<typeof DrawerHeader>
export type DrawerFooterProps = ComponentProps<typeof DrawerFooter>
export type DrawerTitleProps = ComponentProps<typeof DrawerTitle>
export type DrawerDescriptionProps = ComponentProps<typeof DrawerDescription>
