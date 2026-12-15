"use client"

/**
 * label component.
 * Form label text.
 *
 * Files in this folder:
 * - label.tsx — this component (variants are cva groups in this file)
 * - types.ts — public prop types, derived from the signatures
 * - label.css — per-component CSS tokens (imported below)
 * - label.test.tsx — unit tests for this component
 * - index.ts — barrel export; import from "@prajwalraopersonal/my-ui/label"
 *
 * Customize: pass a variant/size prop, or override classes with
 * className (merged last via cn()), or override CSS variables
 * from src/index.css. See docs/COMPONENTS.md.
 */
import "./label.css"

import * as React from "react"
import { cn } from "cn"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }
