/**
 * dialog — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from "./dialog"

export type DialogProps = ComponentProps<typeof Dialog>
export type DialogCloseProps = ComponentProps<typeof DialogClose>
export type DialogContentProps = ComponentProps<typeof DialogContent>
export type DialogDescriptionProps = ComponentProps<typeof DialogDescription>
export type DialogFooterProps = ComponentProps<typeof DialogFooter>
export type DialogHeaderProps = ComponentProps<typeof DialogHeader>
export type DialogOverlayProps = ComponentProps<typeof DialogOverlay>
export type DialogPortalProps = ComponentProps<typeof DialogPortal>
export type DialogTitleProps = ComponentProps<typeof DialogTitle>
export type DialogTriggerProps = ComponentProps<typeof DialogTrigger>
