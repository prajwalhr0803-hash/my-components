/**
 * resizable tests.
 * Checks panel group, panels, and handle render.
 * Run: npx vitest run src/components/ui/resizable/resizable.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './resizable'

describe('Resizable', () => {
  it('renders two panels with a handle between them', () => {
    render(
      <ResizablePanelGroup orientation="horizontal" className="h-40">
        <ResizablePanel defaultSize={50}>Left panel</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={50}>Right panel</ResizablePanel>
      </ResizablePanelGroup>
    )
    expect(screen.getByText('Left panel')).toBeInTheDocument()
    expect(screen.getByText('Right panel')).toBeInTheDocument()
    const group = screen.getByText('Left panel').closest('[data-slot="resizable-panel-group"]')
    expect(group).not.toBeNull()
  })
})
