/**
 * menubar tests.
 * Checks menu opening on click and the item callback.
 * Run: npx vitest run src/components/ui/menubar/menubar.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from './menubar'

describe('Menubar', () => {
  it('opens the menu on trigger click and fires items', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={onSelect}>New file</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    )
    // The menubar trigger has role menuitem (Base UI Menu.Trigger), not button.
    await user.click(screen.getByText('File'))
    const item = await screen.findByText('New file')
    await user.click(item)
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
