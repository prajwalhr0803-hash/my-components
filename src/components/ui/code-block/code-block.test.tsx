/**
 * code-block tests.
 * Checks lines, copy button, clipboard write, and variants.
 * Run: npx vitest run src/components/ui/code-block/code-block.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from './code-block'

describe('CodeBlock', () => {
  it('renders title and numbered lines', () => {
    render(
      <CodeBlock>
        <CodeBlockHeader><CodeBlockTitle>app.ts</CodeBlockTitle></CodeBlockHeader>
        <CodeBlockContent lineNumbers>{'const a = 1\nconst b = 2'}</CodeBlockContent>
      </CodeBlock>
    )
    expect(screen.getByText('app.ts')).toBeInTheDocument()
    expect(screen.getByText('const a = 1')).toBeInTheDocument()
    expect(screen.getByText('const b = 2')).toBeInTheDocument()
  })

  it('copies the value and announces Copied', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    // jsdom exposes navigator.clipboard as a getter only. Redefine it.
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })
    render(
      <CodeBlock>
        <CodeBlockCopyButton value="hello code" />
      </CodeBlock>
    )
    await user.click(screen.getByRole('button', { name: 'Copy' }))
    expect(writeText).toHaveBeenCalledWith('hello code')
    expect(await screen.findByText('Copied')).toBeInTheDocument()
  })

  it('applies the destructive variant and sm size', () => {
    render(<CodeBlock variant="destructive" size="sm">x</CodeBlock>)
    const root = screen.getByText('x').closest('[data-slot="code-block"]')
    expect(root).toHaveAttribute('data-variant', 'destructive')
    expect(root).toHaveAttribute('data-size', 'sm')
  })
})
