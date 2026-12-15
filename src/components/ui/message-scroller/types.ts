/**
 * message-scroller — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton } from "./message-scroller"

export type MessageScrollerProviderProps = ComponentProps<typeof MessageScrollerProvider>
export type MessageScrollerProps = ComponentProps<typeof MessageScroller>
export type MessageScrollerViewportProps = ComponentProps<typeof MessageScrollerViewport>
export type MessageScrollerContentProps = ComponentProps<typeof MessageScrollerContent>
export type MessageScrollerItemProps = ComponentProps<typeof MessageScrollerItem>
export type MessageScrollerButtonProps = ComponentProps<typeof MessageScrollerButton>
