/**
 * navigation-menu tests.
 * Checks hover opens the panel and link hrefs stay intact.
 * Run: npx vitest run src/components/ui/navigation-menu/navigation-menu.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './navigation-menu'

describe('NavigationMenu', () => {
  it('shows panel links after hovering the trigger', async () => {
    const user = userEvent.setup()
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem value="docs">
            <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/install">Installation</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
    await user.hover(screen.getByRole('button', { name: 'Docs' }))
    const link = await screen.findByRole('link', { name: 'Installation' })
    expect(link).toHaveAttribute('href', '/install')
  })
})
