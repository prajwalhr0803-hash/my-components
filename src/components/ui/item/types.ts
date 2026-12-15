/**
 * item — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Item, ItemMedia, ItemContent, ItemActions, ItemGroup, ItemSeparator, ItemTitle, ItemDescription, ItemHeader, ItemFooter } from "./item"

export type ItemProps = ComponentProps<typeof Item>
export type ItemMediaProps = ComponentProps<typeof ItemMedia>
export type ItemContentProps = ComponentProps<typeof ItemContent>
export type ItemActionsProps = ComponentProps<typeof ItemActions>
export type ItemGroupProps = ComponentProps<typeof ItemGroup>
export type ItemSeparatorProps = ComponentProps<typeof ItemSeparator>
export type ItemTitleProps = ComponentProps<typeof ItemTitle>
export type ItemDescriptionProps = ComponentProps<typeof ItemDescription>
export type ItemHeaderProps = ComponentProps<typeof ItemHeader>
export type ItemFooterProps = ComponentProps<typeof ItemFooter>
