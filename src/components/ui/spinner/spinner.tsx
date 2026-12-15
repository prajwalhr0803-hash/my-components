/**
 * spinner component.
 * Loading spinner icon.
 *
 * Files in this folder:
 * - spinner.tsx — this component (variants are cva groups in this file)
 * - types.ts — public prop types, derived from the signatures
 * - spinner.css — per-component CSS tokens (imported below)
 * - spinner.test.tsx — unit tests for this component
 * - index.ts — barrel export; import from "@prajwalraopersonal/my-ui/spinner"
 *
 * Customize: pass a variant/size prop, or override classes with
 * className (merged last via cn()), or override CSS variables
 * from src/index.css. See docs/COMPONENTS.md.
 */
import "./spinner.css"
import { cn } from "cn"
import { Loader2Icon } from "lucide-react"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon data-slot="spinner" role="status" aria-label="Loading" className={cn("size-4 animate-spin", className)} {...props} />
  )
}

export { Spinner }
