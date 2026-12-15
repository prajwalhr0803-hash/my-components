/**
 * sidebar tests.
 * Checks provider composition, menu button, and badge render.
 * Run: npx vitest run src/components/ui/sidebar/sidebar.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from './sidebar'

describe('Sidebar', () => {
  it('renders menu entries inside the provider', () => {
    render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>Dashboard</SidebarMenuButton>
                    <SidebarMenuBadge>3</SidebarMenuBadge>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>
    )
    expect(screen.getByText('Main')).toBeInTheDocument()
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    const sidebar = screen.getByText('Dashboard').closest('[data-slot="sidebar"]')
    expect(sidebar).not.toBeNull()
  })

  it('toggles collapsed state when the trigger is clicked', async () => {
    const user = userEvent.setup()
    render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>Nav</SidebarContent>
        </Sidebar>
        <SidebarTrigger />
      </SidebarProvider>
    )
    // The Sidebar element carries data-state. It starts expanded.
    const sidebarEl = document.querySelector('[data-slot="sidebar"]')
    expect(sidebarEl).toHaveAttribute('data-state', 'expanded')

    // The trigger toggles the provider state to collapsed.
    await user.click(screen.getByRole('button', { name: 'Toggle Sidebar' }))
    expect(sidebarEl).toHaveAttribute('data-state', 'collapsed')
  })
})
