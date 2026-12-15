/**
 * toast — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Toaster, Toast, ToastAction, ToastClose, ToastContent, ToastDescription, ToastPortal, ToastProvider, ToastTitle, ToastViewport } from "./toast"

export type ToasterProps = ComponentProps<typeof Toaster>
export type ToastProps = ComponentProps<typeof Toast>
export type ToastActionProps = ComponentProps<typeof ToastAction>
export type ToastCloseProps = ComponentProps<typeof ToastClose>
export type ToastContentProps = ComponentProps<typeof ToastContent>
export type ToastDescriptionProps = ComponentProps<typeof ToastDescription>
export type ToastPortalProps = ComponentProps<typeof ToastPortal>
export type ToastProviderProps = ComponentProps<typeof ToastProvider>
export type ToastTitleProps = ComponentProps<typeof ToastTitle>
export type ToastViewportProps = ComponentProps<typeof ToastViewport>
