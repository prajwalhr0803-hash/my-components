/**
 * message — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { MessageGroup, Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader } from "./message"

export type MessageGroupProps = ComponentProps<typeof MessageGroup>
export type MessageProps = ComponentProps<typeof Message>
export type MessageAvatarProps = ComponentProps<typeof MessageAvatar>
export type MessageContentProps = ComponentProps<typeof MessageContent>
export type MessageFooterProps = ComponentProps<typeof MessageFooter>
export type MessageHeaderProps = ComponentProps<typeof MessageHeader>
