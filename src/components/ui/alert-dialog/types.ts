/**
 * alert-dialog — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogOverlay, AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger } from "./alert-dialog"

export type AlertDialogProps = ComponentProps<typeof AlertDialog>
export type AlertDialogActionProps = ComponentProps<typeof AlertDialogAction>
export type AlertDialogCancelProps = ComponentProps<typeof AlertDialogCancel>
export type AlertDialogContentProps = ComponentProps<typeof AlertDialogContent>
export type AlertDialogDescriptionProps = ComponentProps<typeof AlertDialogDescription>
export type AlertDialogFooterProps = ComponentProps<typeof AlertDialogFooter>
export type AlertDialogHeaderProps = ComponentProps<typeof AlertDialogHeader>
export type AlertDialogMediaProps = ComponentProps<typeof AlertDialogMedia>
export type AlertDialogOverlayProps = ComponentProps<typeof AlertDialogOverlay>
export type AlertDialogPortalProps = ComponentProps<typeof AlertDialogPortal>
export type AlertDialogTitleProps = ComponentProps<typeof AlertDialogTitle>
export type AlertDialogTriggerProps = ComponentProps<typeof AlertDialogTrigger>
