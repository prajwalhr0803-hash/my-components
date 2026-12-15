/**
 * message tests.
 * Checks message slots and the end alignment attribute.
 * Run: npx vitest run src/components/ui/message/message.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from './message'

describe('Message', () => {
  it('renders avatar, header, body, and footer', () => {
    render(
      <MessageGroup>
        <Message align="end">
          <MessageAvatar>
            <Avatar size="sm"><AvatarFallback>AD</AvatarFallback></Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>Ada</MessageHeader>
            <p>Hello from the chat</p>
            <MessageFooter>10:24</MessageFooter>
          </MessageContent>
        </Message>
      </MessageGroup>
    )
    expect(screen.getByText('Ada')).toBeInTheDocument()
    expect(screen.getByText('Hello from the chat')).toBeInTheDocument()
    expect(screen.getByText('10:24')).toBeInTheDocument()
    const row = screen.getByText('Hello from the chat').closest('[data-slot="message"]')
    expect(row).toHaveAttribute('data-align', 'end')
  })
})
