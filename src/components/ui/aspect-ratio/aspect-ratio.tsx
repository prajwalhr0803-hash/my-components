/**
 * aspect-ratio component.
 * Box that keeps a fixed width-to-height ratio.
 *
 * Files in this folder:
 * - aspect-ratio.tsx — this component (variants are cva groups in this file)
 * - types.ts — public prop types, derived from the signatures
 * - aspect-ratio.css — per-component CSS tokens (imported below)
 * - aspect-ratio.test.tsx — unit tests for this component
 * - index.ts — barrel export; import from "@prajwalraopersonal/my-ui/aspect-ratio"
 *
 * Customize: pass a variant/size prop, or override classes with
 * className (merged last via cn()), or override CSS variables
 * from src/index.css. See docs/COMPONENTS.md.
 */
import "./aspect-ratio.css"
import { cn } from "cn"

function AspectRatio({
  ratio,
  className,
  ...props
}: React.ComponentProps<"div"> & { ratio: number }) {
  return (
    <div
      data-slot="aspect-ratio"
      style={
        {
          "--ratio": ratio,
        } as React.CSSProperties
      }
      className={cn("relative aspect-(--ratio)", className)}
      {...props}
    />
  )
}

export { AspectRatio }
