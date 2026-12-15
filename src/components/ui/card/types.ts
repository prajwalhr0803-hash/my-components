/**
 * card — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent } from "./card"

export type CardProps = ComponentProps<typeof Card>
export type CardHeaderProps = ComponentProps<typeof CardHeader>
export type CardFooterProps = ComponentProps<typeof CardFooter>
export type CardTitleProps = ComponentProps<typeof CardTitle>
export type CardActionProps = ComponentProps<typeof CardAction>
export type CardDescriptionProps = ComponentProps<typeof CardDescription>
export type CardContentProps = ComponentProps<typeof CardContent>
