/**
 * direction component.
 * Right-to-left direction provider from Base UI.
 *
 * Files in this folder:
 * - direction.tsx — this component (variants are cva groups in this file)
 * - types.ts — public prop types, derived from the signatures
 * - direction.css — per-component CSS tokens (imported below)
 * - direction.test.tsx — unit tests for this component
 * - index.ts — barrel export; import from "@prajwalraopersonal/my-ui/direction"
 *
 * Customize: pass a variant/size prop, or override classes with
 * className (merged last via cn()), or override CSS variables
 * from src/index.css. See docs/COMPONENTS.md.
 */
import "./direction.css"
export {
  DirectionProvider,
  useDirection,
} from "@base-ui/react/direction-provider"
