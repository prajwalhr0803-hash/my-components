import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Unmount every rendered tree between tests, so each test starts clean.
afterEach(() => {
  cleanup()
})

// jsdom lacks matchMedia. Several components (sidebar, chart, theme) call it.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

// jsdom lacks ResizeObserver. Carousel, chart and sidebar observe sizes.
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.ResizeObserver = ResizeObserverMock

// jsdom lacks IntersectionObserver. Message scroller and virtual lists use it.
class IntersectionObserverMock {
  root = null
  rootMargin = ''
  thresholds: number[] = []
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
window.IntersectionObserver = IntersectionObserverMock as unknown as typeof IntersectionObserver

// jsdom lacks the pointer capture API. Base UI menus and selects call it.
if (!Element.prototype.hasPointerCapture) {
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.setPointerCapture = vi.fn()
  Element.prototype.releasePointerCapture = vi.fn()
}

// jsdom lacks scrollIntoView. Command and select use it to keep the active item visible.
Element.prototype.scrollIntoView = vi.fn()

// jsdom lacks these layout APIs. Radix/Base UI overlays read them.
Object.defineProperty(window, 'getComputedStyle', {
  value: window.getComputedStyle,
})
