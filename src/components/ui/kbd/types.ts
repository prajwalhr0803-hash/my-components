/**
 * kbd — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Kbd, KbdGroup } from "./kbd"

export type KbdProps = ComponentProps<typeof Kbd>
export type KbdGroupProps = ComponentProps<typeof KbdGroup>
