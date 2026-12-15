/**
 * alert — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Alert, AlertTitle, AlertDescription, AlertAction } from "./alert"

export type AlertProps = ComponentProps<typeof Alert>
export type AlertTitleProps = ComponentProps<typeof AlertTitle>
export type AlertDescriptionProps = ComponentProps<typeof AlertDescription>
export type AlertActionProps = ComponentProps<typeof AlertAction>
