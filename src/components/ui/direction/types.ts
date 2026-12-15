/**
 * direction — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { DirectionProvider } from "./direction"

export type DirectionProviderProps = ComponentProps<typeof DirectionProvider>
import type { useDirection } from "./direction"
export type UseDirectionReturn = ReturnType<typeof useDirection>
