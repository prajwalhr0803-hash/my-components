/**
 * breadcrumb — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis } from "./breadcrumb"

export type BreadcrumbProps = ComponentProps<typeof Breadcrumb>
export type BreadcrumbListProps = ComponentProps<typeof BreadcrumbList>
export type BreadcrumbItemProps = ComponentProps<typeof BreadcrumbItem>
export type BreadcrumbLinkProps = ComponentProps<typeof BreadcrumbLink>
export type BreadcrumbPageProps = ComponentProps<typeof BreadcrumbPage>
export type BreadcrumbSeparatorProps = ComponentProps<typeof BreadcrumbSeparator>
export type BreadcrumbEllipsisProps = ComponentProps<typeof BreadcrumbEllipsis>
