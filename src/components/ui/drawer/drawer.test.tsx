/**
 * drawer tests.
 * Checks open content and closed trigger rendering.
 * Run: npx vitest run src/components/ui/drawer/drawer.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from './drawer'

describe('Drawer', () => {
  it('shows title and description when open', () => {
    render(
      <Drawer open>
        <DrawerContent>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Refine the list.</DrawerDescription>
        </DrawerContent>
      </Drawer>
    )
    expect(screen.getByText('Filters')).toBeInTheDocument()
    expect(screen.getByText('Refine the list.')).toBeInTheDocument()
  })

  it('renders the trigger when closed', () => {
    render(
      <Drawer>
        <DrawerTrigger>Open filters</DrawerTrigger>
        <DrawerContent><DrawerTitle>Filters</DrawerTitle></DrawerContent>
      </Drawer>
    )
    expect(screen.getByRole('button', { name: 'Open filters' })).toBeInTheDocument()
    expect(screen.queryByText('Filters')).not.toBeInTheDocument()
  })
})
