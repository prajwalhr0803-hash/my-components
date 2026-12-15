/**
 * input-group — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea } from "./input-group"

export type InputGroupProps = ComponentProps<typeof InputGroup>
export type InputGroupAddonProps = ComponentProps<typeof InputGroupAddon>
export type InputGroupButtonProps = ComponentProps<typeof InputGroupButton>
export type InputGroupTextProps = ComponentProps<typeof InputGroupText>
export type InputGroupInputProps = ComponentProps<typeof InputGroupInput>
export type InputGroupTextareaProps = ComponentProps<typeof InputGroupTextarea>
