/**
 * chart tests.
 * Checks the container slot and injected CSS color variables.
 * Run: npx vitest run src/components/ui/chart/chart.test.tsx
 */
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Bar, BarChart } from 'recharts'

import { ChartContainer } from './chart'

const data = [
  { month: 'Jan', desktop: 186 },
  { month: 'Feb', desktop: 305 },
]

describe('Chart', () => {
  it('renders the chart container and injects color variables', () => {
    const { container } = render(
      <ChartContainer config={{ desktop: { label: 'Desktop', color: '#2563eb' } }}>
        <BarChart data={data}>
          <Bar dataKey="desktop" fill="var(--color-desktop)" />
        </BarChart>
      </ChartContainer>
    )
    const chart = container.querySelector('[data-slot="chart"]')
    expect(chart).not.toBeNull()
    // ChartStyle writes --color-desktop into a <style> tag in the container.
    expect(chart?.querySelector('style')?.textContent).toContain('--color-desktop: #2563eb')
  })
})
