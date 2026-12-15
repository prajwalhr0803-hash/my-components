/**
 * trace tests.
 * Checks trace line status and collapsible detail expansion.
 * Run: npx vitest run src/components/ui/trace/trace.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { CheckIcon, FileIcon } from 'lucide-react'

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from './trace'

describe('Trace', () => {
  it('renders trace lines with status', () => {
    render(
      <Trace>
        <TraceLine status="running">
          <TraceIcon><FileIcon /></TraceIcon>
          <TraceTitle>Read file</TraceTitle>
          <TraceDescription>src/App.tsx</TraceDescription>
        </TraceLine>
      </Trace>
    )
    expect(screen.getByText('Read file')).toBeInTheDocument()
    expect(screen.getByText('src/App.tsx')).toBeInTheDocument()
    const line = screen.getByText('Read file').closest('[data-slot="trace-line"]')
    expect(line).toHaveAttribute('data-status', 'running')
  })

  it('expands collapsible detail on trigger click', async () => {
    const user = userEvent.setup()
    render(
      <Trace>
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceIcon><CheckIcon /></TraceIcon>
            <TraceTitle>Search</TraceTitle>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>Found 3 matches</TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>
    )
    await user.click(screen.getByText('Search'))
    expect(await screen.findByText('Found 3 matches')).toBeInTheDocument()
  })
})
