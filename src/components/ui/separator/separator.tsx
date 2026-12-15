/**
 * separator component.
 * Horizontal or vertical divider line.
 *
 * Files in this folder:
 * - separator.tsx — this component (variants are cva groups in this file)
 * - types.ts — public prop types, derived from the signatures
 * - separator.css — per-component CSS tokens (imported below)
 * - separator.test.tsx — unit tests for this component
 * - index.ts — barrel export; import from "@prajwalraopersonal/my-ui/separator"
 *
 * Customize: pass a variant/size prop, or override classes with
 * className (merged last via cn()), or override CSS variables
 * from src/index.css. See docs/COMPONENTS.md.
 */
import "./separator.css"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "cn"

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
