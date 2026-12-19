import * as React from "react"
import { cn } from "cn"

import { useScrollProgress } from "@/components/ui/scroll-scene"

/** The stack every layer sits in; fills the pinned stage. Order in the DOM is depth order. */
function ParallaxLayers({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="parallax-layers"
      className={cn("absolute inset-0", className)}
      {...props}
    />
  )
}

/**
 * One layer of a parallax stack. Far layers (depth near 0) barely move, near
 * layers (depth near 1) travel the full distance, so the scene parts instead
 * of sliding off as one sheet. Must sit inside a ScrollScene.
 */
function ParallaxLayer({
  depth = 0.5,
  distance = 40,
  scale,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** 0 moves like the horizon, 1 like the foreground. */
  depth?: number
  /** How far a depth-1 layer travels across the whole scene, in vh. */
  distance?: number
  /** Optional scale range, e.g. [0.96, 1] to settle, or [1, 1.12] to approach. */
  scale?: [from: number, to: number]
}) {
  const ref = React.useRef<HTMLDivElement>(null)

  useScrollProgress((progress) => {
    const el = ref.current
    if (!el) return
    const [from = 1, to = 1] = scale ?? []
    const grow = from + (to - from) * progress
    el.style.transform = `translate3d(0, ${(-depth * distance * progress).toFixed(3)}vh, 0) scale(${grow.toFixed(4)})`
  })

  return (
    <div
      ref={ref}
      data-slot="parallax-layer"
      data-depth={depth}
      className={cn("absolute inset-0 will-change-transform", className)}
      {...props}
    />
  )
}

export { ParallaxLayers, ParallaxLayer }
