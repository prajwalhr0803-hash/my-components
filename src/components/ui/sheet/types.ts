/**
 * sheet — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription } from "./sheet"

export type SheetProps = ComponentProps<typeof Sheet>
export type SheetTriggerProps = ComponentProps<typeof SheetTrigger>
export type SheetCloseProps = ComponentProps<typeof SheetClose>
export type SheetContentProps = ComponentProps<typeof SheetContent>
export type SheetHeaderProps = ComponentProps<typeof SheetHeader>
export type SheetFooterProps = ComponentProps<typeof SheetFooter>
export type SheetTitleProps = ComponentProps<typeof SheetTitle>
export type SheetDescriptionProps = ComponentProps<typeof SheetDescription>
