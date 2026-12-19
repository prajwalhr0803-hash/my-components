import * as React from "react"

type FrameHandler = (time: number) => void

const subscribers = new Set<FrameHandler>()
let raf = 0

function loop(time: number) {
  subscribers.forEach((fn) => fn(time))
  raf = requestAnimationFrame(loop)
}

/**
 * Subscribe to the library's single requestAnimationFrame loop. Every
 * scroll-driven component on the page shares one loop, so scroll never goes
 * through React state. Returns an unsubscribe function.
 */
export function onScrollFrame(fn: FrameHandler) {
  if (typeof window === "undefined") return () => {}
  subscribers.add(fn)
  if (subscribers.size === 1) raf = requestAnimationFrame(loop)
  return () => {
    subscribers.delete(fn)
    if (subscribers.size === 0) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }
}

/** Run fn on every shared frame, always calling the latest render's closure. */
export function useScrollFrame(fn: FrameHandler) {
  const callback = React.useRef(fn)
  React.useEffect(() => {
    callback.current = fn
  })
  React.useEffect(() => onScrollFrame((time) => callback.current(time)), [])
}
