/**
 * toast tests.
 * Checks the shared toast manager renders title and description.
 * Run: npx vitest run src/components/ui/toast/toast.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Button } from '@/components/ui/button'
import { Toaster, toast } from './toast'

describe('Toast', () => {
  it('shows a toast added through the shared manager', async () => {
    const user = userEvent.setup()
    render(
      <Toaster>
        <Button
          onClick={() =>
            toast.add({ title: 'Profile saved', description: 'Changes are live.', type: 'success' })
          }
        >
          Save profile
        </Button>
      </Toaster>
    )
    await user.click(screen.getByRole('button', { name: 'Save profile' }))
    expect(await screen.findByText('Profile saved')).toBeInTheDocument()
    expect(screen.getByText('Changes are live.')).toBeInTheDocument()
  })
})
