import * as React from "react"
import { cn } from "cn"

import { clamp, easeOutCubic, range } from "@/lib/scroll-math"
import { useScrollProgress } from "@/components/ui/scroll-scene"

type DrawPathLeg = {
  /** SVG path data. */
  d: string
  /** Caption shown while this leg draws. */
  title?: string
  body?: string
  /** Readout value reached when this leg finishes. */
  value?: number
}

/**
 * A route that inks itself as the visitor scrolls, with a rider on the active
 * leg and a counter that tracks it. Each leg gets an equal slice of the
 * progress window; give every leg a value if you want a running total.
 * Must sit inside a ScrollScene.
 */
function DrawPath({
  legs,
  viewBox = "0 0 1200 600",
  window: windowRange = [0.06, 0.92],
  valueFormat = (value: number) => String(value),
  label = "Diagram drawn as you scroll.",
  ghost = true,
  className,
  svgClassName,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  legs: DrawPathLeg[]
  viewBox?: string
  /** Progress window the drawing occupies inside the scene. */
  window?: [number, number]
  valueFormat?: (value: number) => string
  label?: string
  /** Show a faint dashed preview of the whole route under the drawn line. */
  ghost?: boolean
  svgClassName?: string
}) {
  const legRefs = React.useRef<(SVGPathElement | null)[]>([])
  const riderRef = React.useRef<SVGGElement>(null)
  const valueRef = React.useRef<HTMLSpanElement>(null)
  const titleRef = React.useRef<HTMLHeadingElement>(null)
  const bodyRef = React.useRef<HTMLParagraphElement>(null)
  const current = React.useRef(-1)

  const hasValues = legs.some((leg) => leg.value !== undefined)
  const hasCaption = legs.some((leg) => leg.title || leg.body)

  useScrollProgress((progress) => {
    if (legs.length === 0) return
    const u = range(progress, windowRange[0], windowRange[1]) * legs.length
    const active = clamp(Math.floor(u), 0, legs.length - 1)

    legs.forEach((_, i) => {
      const path = legRefs.current[i]
      if (!path) return
      const k = easeOutCubic(clamp(u - i))
      path.style.strokeDashoffset = String(1 - k)
      if (i === active && riderRef.current) {
        // getTotalLength() is the real length, whatever pathLength says.
        const point = path.getPointAtLength(path.getTotalLength() * k)
        riderRef.current.setAttribute(
          "transform",
          `translate(${point.x} ${point.y})`
        )
        // Hidden until it has a position, so it never flashes at the origin.
        riderRef.current.style.opacity = "1"
      }
    })

    if (valueRef.current && hasValues) {
      // Finished legs plus the part of the active one, so the number and the
      // line always agree.
      let total = 0
      for (let i = 0; i < legs.length; i++) {
        const value = legs[i].value ?? 0
        if (i < active) total += value
        else if (i === active) total += value * easeOutCubic(clamp(u - i))
      }
      valueRef.current.textContent = valueFormat(Math.round(total))
    }

    // Discrete change: touch the DOM only when the leg changes.
    if (active !== current.current) {
      current.current = active
      if (titleRef.current) titleRef.current.textContent = legs[active].title ?? ""
      if (bodyRef.current) bodyRef.current.textContent = legs[active].body ?? ""
    }
  })

  return (
    <div
      data-slot="draw-path"
      className={cn("relative flex flex-col gap-4", className)}
      {...props}
    >
      <svg
        viewBox={viewBox}
        role="img"
        aria-label={label}
        className={cn("w-full", svgClassName)}
      >
        {ghost && (
          <g
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="1.5"
            strokeDasharray="3 6"
            className="text-foreground"
          >
            {legs.map((leg, i) => (
              <path key={i} d={leg.d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        )}
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-foreground"
        >
          {legs.map((leg, i) => (
            <path
              key={i}
              ref={(node) => {
                legRefs.current[i] = node
              }}
              d={leg.d}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
        <g ref={riderRef} className="text-foreground" style={{ opacity: 0 }}>
          <circle r="11" fill="currentColor" opacity="0.2" />
          <circle r="4.5" fill="currentColor" />
        </g>
      </svg>
      {hasValues && (
        <p
          aria-live="off"
          className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase tabular-nums"
        >
          <span ref={valueRef}>{valueFormat(0)}</span>
        </p>
      )}
      {hasCaption && (
        <div aria-live="polite" className="min-h-10">
          <h3 ref={titleRef} className="text-sm font-medium" />
          <p ref={bodyRef} className="text-sm text-muted-foreground" />
        </div>
      )}
    </div>
  )
}

export { DrawPath, type DrawPathLeg }
