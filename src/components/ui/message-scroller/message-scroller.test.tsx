/**
 * message-scroller tests.
 * Checks provider composition and message items in the viewport.
 * Run: npx vitest run src/components/ui/message-scroller/message-scroller.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from './message-scroller'

describe('MessageScroller', () => {
  it('renders messages inside the viewport', () => {
    render(
      <MessageScrollerProvider>
        <MessageScroller className="h-40">
          <MessageScrollerViewport aria-label="Messages">
            <MessageScrollerContent>
              <MessageScrollerItem messageId="m1" scrollAnchor>First message</MessageScrollerItem>
              <MessageScrollerItem messageId="m2">Second message</MessageScrollerItem>
            </MessageScrollerContent>
          </MessageScrollerViewport>
        </MessageScroller>
      </MessageScrollerProvider>
    )
    expect(screen.getByText('First message')).toBeInTheDocument()
    expect(screen.getByText('Second message')).toBeInTheDocument()
    const viewport = screen.getByText('First message').closest('[data-slot="message-scroller-viewport"]')
    expect(viewport).not.toBeNull()
  })
})
