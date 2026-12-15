/**
 * attachment tests.
 * Checks file slots, done state, and the action button.
 * Run: npx vitest run src/components/ui/attachment/attachment.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { FileIcon } from 'lucide-react'

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from './attachment'

describe('Attachment', () => {
  it('shows file name, size, and media in done state', () => {
    render(
      <Attachment state="done">
        <AttachmentMedia variant="icon"><FileIcon /></AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>report.pdf</AttachmentTitle>
          <AttachmentDescription>2 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    )
    expect(screen.getByText('report.pdf')).toBeInTheDocument()
    expect(screen.getByText('2 MB')).toBeInTheDocument()
    const root = screen.getByText('report.pdf').closest('[data-slot="attachment"]')
    expect(root).toHaveAttribute('data-state', 'done')
  })

  it('fires the action button on click', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Attachment>
        <AttachmentContent><AttachmentTitle>a.txt</AttachmentTitle></AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Download" onClick={onClick} />
        </AttachmentActions>
      </Attachment>
    )
    await user.click(screen.getByRole('button', { name: 'Download' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
