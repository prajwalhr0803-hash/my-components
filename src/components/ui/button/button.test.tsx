import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button } from './button'

// Button is the base action control. These tests check that it renders its
// label, forwards clicks, respects `disabled`, and applies variant classes.
describe('Button', () => {
  it('renders its children as the button label', () => {
    // Act: render a plain button.
    render(<Button>Save</Button>)

    // Assert: the accessible role and name come from the children.
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  it('calls onClick when the user clicks it', async () => {
    // Arrange: a spy stands in for the consumer's handler.
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(<Button onClick={onClick}>Save</Button>)

    // Act: click the button.
    await user.click(screen.getByRole('button', { name: 'Save' }))

    // Assert: the handler ran exactly once.
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not fire onClick when disabled', async () => {
    // Arrange: a disabled button with a spy handler.
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>
    )

    // Act: try to click it.
    await user.click(screen.getByRole('button', { name: 'Save' }))

    // Assert: disabled buttons swallow the click.
    expect(onClick).not.toHaveBeenCalled()
  })

  it('applies the destructive variant classes', () => {
    // Act: render the destructive variant.
    render(<Button variant="destructive">Delete</Button>)

    // Assert: the variant class lands on the element, not a default one.
    const button = screen.getByRole('button', { name: 'Delete' })
    expect(button.className).toContain('bg-destructive')
  })

  it('renders as a link when nativeButton is false and render is a link', () => {
    // Act: ask the button to render an anchor instead of a <button>.
    const { container } = render(
      <Button nativeButton={false} render={<a href="/docs" />}>
        Docs
      </Button>
    )

    // Assert: Base UI keeps button styling and role, but the rendered tag
    // is an anchor with the href. No <button> tag is in the tree.
    const label = screen.getByText('Docs')
    const link = label.closest('a')
    expect(link).not.toBeNull()
    expect(link).toHaveAttribute('href', '/docs')
    expect(container.querySelector('button')).toBeNull()
  })
})
