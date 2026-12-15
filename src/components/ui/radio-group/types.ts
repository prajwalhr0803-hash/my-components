/**
 * radio-group — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { RadioGroup, RadioGroupItem } from "./radio-group"

export type RadioGroupProps = ComponentProps<typeof RadioGroup>
export type RadioGroupItemProps = ComponentProps<typeof RadioGroupItem>
