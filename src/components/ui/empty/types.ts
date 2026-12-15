/**
 * empty — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia } from "./empty"

export type EmptyProps = ComponentProps<typeof Empty>
export type EmptyHeaderProps = ComponentProps<typeof EmptyHeader>
export type EmptyTitleProps = ComponentProps<typeof EmptyTitle>
export type EmptyDescriptionProps = ComponentProps<typeof EmptyDescription>
export type EmptyContentProps = ComponentProps<typeof EmptyContent>
export type EmptyMediaProps = ComponentProps<typeof EmptyMedia>
