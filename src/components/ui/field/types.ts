/**
 * field — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Field, FieldLabel, FieldDescription, FieldError, FieldGroup, FieldLegend, FieldSeparator, FieldSet, FieldContent, FieldTitle } from "./field"

export type FieldProps = ComponentProps<typeof Field>
export type FieldLabelProps = ComponentProps<typeof FieldLabel>
export type FieldDescriptionProps = ComponentProps<typeof FieldDescription>
export type FieldErrorProps = ComponentProps<typeof FieldError>
export type FieldGroupProps = ComponentProps<typeof FieldGroup>
export type FieldLegendProps = ComponentProps<typeof FieldLegend>
export type FieldSeparatorProps = ComponentProps<typeof FieldSeparator>
export type FieldSetProps = ComponentProps<typeof FieldSet>
export type FieldContentProps = ComponentProps<typeof FieldContent>
export type FieldTitleProps = ComponentProps<typeof FieldTitle>
