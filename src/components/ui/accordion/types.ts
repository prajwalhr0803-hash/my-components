/**
 * accordion — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./accordion"

export type AccordionProps = ComponentProps<typeof Accordion>
export type AccordionItemProps = ComponentProps<typeof AccordionItem>
export type AccordionTriggerProps = ComponentProps<typeof AccordionTrigger>
export type AccordionContentProps = ComponentProps<typeof AccordionContent>
