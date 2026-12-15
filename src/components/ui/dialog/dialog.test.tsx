/**
 * dialog tests.
 * Checks closed trigger, open content, and close callback.
 * Run: npx vitest run src/components/ui/dialog/dialog.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from './dialog'

describe('Dialog', () => {
  it('shows the trigger when closed', () => {
    render(
      <Dialog>
        <DialogTrigger>Open settings</DialogTrigger>
        <DialogContent><DialogTitle>Settings</DialogTitle></DialogContent>
      </Dialog>
    )
    expect(screen.getByRole('button', { name: 'Open settings' })).toBeInTheDocument()
    expect(screen.queryByText('Settings')).not.toBeInTheDocument()
  })

  it('shows title and description when open and reports close', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(
      <Dialog open onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogTitle>Profile</DialogTitle>
          <DialogDescription>Your public profile.</DialogDescription>
          <DialogClose>Done closing</DialogClose>
        </DialogContent>
      </Dialog>
    )
    expect(screen.getByText('Profile')).toBeInTheDocument()
    expect(screen.getByText('Your public profile.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Done closing' }))
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything())
  })
})
