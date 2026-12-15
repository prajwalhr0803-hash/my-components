/**
 * marker — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Marker, MarkerIcon, MarkerContent } from "./marker"

export type MarkerProps = ComponentProps<typeof Marker>
export type MarkerIconProps = ComponentProps<typeof MarkerIcon>
export type MarkerContentProps = ComponentProps<typeof MarkerContent>
