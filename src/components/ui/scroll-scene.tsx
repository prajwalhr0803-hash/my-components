import * as React from "react"
import { cn } from "cn"

import { pinProgress } from "@/lib/scroll-math"
import { onScrollFrame } from "@/hooks/use-scroll-frame"

type ScrollSceneContextValue = {
  subscribe: (fn: (progress: number) => void) => () => void
}

const ScrollSceneContext =
  React.createContext<ScrollSceneContextValue | null>(null)

/**
 * A tall section the visitor scrolls through while its stage stays pinned.
 * Writes --scroll-progress (0–1) on the section every frame, so CSS beats can
 * read it too, and hands the same value to every subscriber below.
 */
function ScrollScene({
  length = 3,
  className,
  style,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "ref"> & {
  /** How many viewport heights the scene stays pinned for. */
  length?: number
}) {
  const sectionRef = React.useRef<HTMLElement>(null)
  const subscribers = React.useRef(new Set<(progress: number) => void>())

  const subscribe = React.useCallback(
    (fn: (progress: number) => void) => {
      subscribers.current.add(fn)
      return () => {
        subscribers.current.delete(fn)
      }
    },
    []
  )

  const context = React.useMemo(() => ({ subscribe }), [subscribe])

  // Start the CSS variable at 0 so beats that read it are valid before the
  // first frame (an unresolved var() is dropped).
  const sceneStyle = {
    "--scroll-progress": 0,
    height: `calc(${length} * 100svh)`,
    ...style,
  } as React.CSSProperties

  React.useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    let last = -1
    return onScrollFrame(() => {
      const { p, rect, vh } = pinProgress(el)
      // Off screen: skip the work. Unchanged progress: skip the writes.
      if (rect.bottom < 0 || rect.top > vh) return
      if (Math.abs(p - last) < 0.00005) return
      last = p
      el.style.setProperty("--scroll-progress", p.toFixed(4))
      subscribers.current.forEach((fn) => fn(p))
    })
  }, [])

  return (
    <ScrollSceneContext.Provider value={context}>
      <section
        data-slot="scroll-scene"
        className={cn("relative", className)}
        style={sceneStyle}
        {...props}
        ref={sectionRef}
      >
        {children}
      </section>
    </ScrollSceneContext.Provider>
  )
}

/**
 * The pinned viewport inside a ScrollScene. Keep scroll-driven content in
 * here; transform and opacity are the only properties the loop should write.
 */
function ScrollSceneStage({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="scroll-scene-stage"
      className={cn("sticky top-0 h-svh overflow-clip", className)}
      {...props}
    />
  )
}

/**
 * Subscribe to the scene's progress without re-rendering: fn runs on the
 * shared frame loop with p from 0 to 1, and should write styles to refs.
 * For discrete changes, update state only when the step index changes.
 */
function useScrollProgress(fn: (progress: number) => void) {
  const context = React.useContext(ScrollSceneContext)
  if (!context) {
    throw new Error("useScrollProgress must be used within a <ScrollScene />")
  }
  const callback = React.useRef(fn)
  React.useEffect(() => {
    callback.current = fn
  })
  React.useEffect(
    () => context.subscribe((progress) => callback.current(progress)),
    [context]
  )
}

export { ScrollScene, ScrollSceneStage, useScrollProgress }
