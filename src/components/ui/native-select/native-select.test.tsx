/**
 * native-select tests.
 * Checks native change events and the sm size attribute.
 * Run: npx vitest run src/components/ui/native-select/native-select.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { NativeSelect, NativeSelectOption } from './native-select'

describe('NativeSelect', () => {
  it('changes value and reports it, with sm size', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <NativeSelect size="sm" aria-label="Fruit" onChange={onChange}>
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="pear">Pear</NativeSelectOption>
      </NativeSelect>
    )
    const select = screen.getByLabelText('Fruit')
    expect(select).toHaveAttribute('data-size', 'sm')
    await user.selectOptions(select, 'pear')
    expect(select).toHaveValue('pear')
    expect(onChange).toHaveBeenCalled()
  })
})
