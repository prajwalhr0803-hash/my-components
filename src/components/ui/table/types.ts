/**
 * table — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption } from "./table"

export type TableProps = ComponentProps<typeof Table>
export type TableHeaderProps = ComponentProps<typeof TableHeader>
export type TableBodyProps = ComponentProps<typeof TableBody>
export type TableFooterProps = ComponentProps<typeof TableFooter>
export type TableHeadProps = ComponentProps<typeof TableHead>
export type TableRowProps = ComponentProps<typeof TableRow>
export type TableCellProps = ComponentProps<typeof TableCell>
export type TableCaptionProps = ComponentProps<typeof TableCaption>
