/**
 * button-group — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group"

export type ButtonGroupProps = ComponentProps<typeof ButtonGroup>
export type ButtonGroupSeparatorProps = ComponentProps<typeof ButtonGroupSeparator>
export type ButtonGroupTextProps = ComponentProps<typeof ButtonGroupText>
