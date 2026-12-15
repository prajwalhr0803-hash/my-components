/**
 * input-otp tests.
 * Checks digit slots fill while typing and onChange fires.
 * Run: npx vitest run src/components/ui/input-otp/input-otp.test.tsx
 */
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { InputOTP, InputOTPGroup, InputOTPSlot } from './input-otp'

describe('InputOTP', () => {
  it('fills slots while typing a code', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const { container } = render(
      <InputOTP maxLength={4} onChange={onChange}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    )
    const hiddenInput = container.querySelector('input')
    expect(hiddenInput).not.toBeNull()
    await user.click(hiddenInput as HTMLElement)
    await user.keyboard('1234')
    expect(onChange).toHaveBeenCalled()
    const slots = container.querySelectorAll('[data-slot="input-otp-slot"]')
    expect(slots[0]?.textContent).toContain('1')
    expect(slots[1]?.textContent).toContain('2')
  })
})
