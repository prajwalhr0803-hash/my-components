/**
 * avatar — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarBadge } from "./avatar"

export type AvatarProps = ComponentProps<typeof Avatar>
export type AvatarImageProps = ComponentProps<typeof AvatarImage>
export type AvatarFallbackProps = ComponentProps<typeof AvatarFallback>
export type AvatarGroupProps = ComponentProps<typeof AvatarGroup>
export type AvatarGroupCountProps = ComponentProps<typeof AvatarGroupCount>
export type AvatarBadgeProps = ComponentProps<typeof AvatarBadge>
