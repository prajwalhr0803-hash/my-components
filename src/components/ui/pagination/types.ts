/**
 * pagination — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"
import type { Button } from "@/components/ui/button"

// PaginationLink renders as an anchor. `isActive` selects the outline
// variant. `size` comes from Button.
export type PaginationLinkProps = {
  isActive?: boolean
} & Pick<ComponentProps<typeof Button>, "size"> &
  ComponentProps<"a">

import type { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationNext, PaginationPrevious } from "./pagination"

export type PaginationProps = ComponentProps<typeof Pagination>
export type PaginationContentProps = ComponentProps<typeof PaginationContent>
export type PaginationEllipsisProps = ComponentProps<typeof PaginationEllipsis>
export type PaginationItemProps = ComponentProps<typeof PaginationItem>
export type PaginationNextProps = ComponentProps<typeof PaginationNext>
export type PaginationPreviousProps = ComponentProps<typeof PaginationPrevious>
