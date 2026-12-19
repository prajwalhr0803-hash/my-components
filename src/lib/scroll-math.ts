/** Clamp v between min and max. */
export const clamp = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v))

/** Where v sits between a and b, clamped to 0–1. The unit every beat is written in. */
export const range = (v: number, a: number, b: number) => {
  const span = b - a
  if (span === 0) return v < a ? 0 : 1
  return clamp((v - a) / span)
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export const smoothstep = (t: number) => {
  const x = clamp(t)
  return x * x * (3 - 2 * x)
}

export const easeOutCubic = (t: number) => 1 - (1 - clamp(t)) ** 3

/**
 * Progress through a tall section whose child is position: sticky.
 * 0 when the section's top meets the viewport top, 1 when the pinned child
 * is about to unpin.
 */
export function pinProgress(el: HTMLElement, vh = window.innerHeight) {
  const rect = el.getBoundingClientRect()
  return {
    p: clamp(-rect.top / Math.max(1, rect.height - vh)),
    rect,
    vh,
  }
}
