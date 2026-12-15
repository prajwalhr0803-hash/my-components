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

// jsdom lacks element.getAnimations. Base UI ScrollArea calls it on a
// timer after mount. Without this mock the timer throws an unhandled
// error after unmount and the test run exits 1.
if (typeof Element.prototype.getAnimations !== 'function') {
  Element.prototype.getAnimations = () => []
}

// jsdom lacks document.elementFromPoint. input-otp calls it on blur.
// Without this mock the call throws an unhandled error and the test
// run exits 1 even when every test passes. Return null: no element
// sits at the caret point in a zero-size layout.
if (typeof document.elementFromPoint !== 'function') {
  document.elementFromPoint = () => null
}

// jsdom lacks these layout APIs. Radix/Base UI overlays read them.
Object.defineProperty(window, 'getComputedStyle', {
  value: window.getComputedStyle,
})
