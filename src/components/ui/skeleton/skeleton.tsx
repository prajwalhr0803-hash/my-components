/**
 * skeleton component.
 * Gray loading placeholder block.
 *
 * Files in this folder:
 * - skeleton.tsx — this component (variants are cva groups in this file)
 * - types.ts — public prop types, derived from the signatures
 * - skeleton.css — per-component CSS tokens (imported below)
 * - skeleton.test.tsx — unit tests for this component
 * - index.ts — barrel export; import from "@prajwalraopersonal/my-ui/skeleton"
 *
 * Customize: pass a variant/size prop, or override classes with
 * className (merged last via cn()), or override CSS variables
 * from src/index.css. See docs/COMPONENTS.md.
 */
import "./skeleton.css"
import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
