/**
 * native-select — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

// NativeSelect accepts every native <select> prop except `size`.
// Its own `size` prop only changes height and padding.
export type NativeSelectProps = Omit<ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}

import type { NativeSelectOptGroup, NativeSelectOption } from "./native-select"

export type NativeSelectOptGroupProps = ComponentProps<typeof NativeSelectOptGroup>
export type NativeSelectOptionProps = ComponentProps<typeof NativeSelectOption>
