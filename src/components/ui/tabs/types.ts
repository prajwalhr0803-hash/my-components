/**
 * tabs — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs"

export type TabsProps = ComponentProps<typeof Tabs>
export type TabsListProps = ComponentProps<typeof TabsList>
export type TabsTriggerProps = ComponentProps<typeof TabsTrigger>
export type TabsContentProps = ComponentProps<typeof TabsContent>
