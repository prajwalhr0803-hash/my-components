/**
 * field tests.
 * Checks label binding, description, and error message rendering.
 * Run: npx vitest run src/components/ui/field/field.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Input } from '@/components/ui/input'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from './field'

describe('Field', () => {
  it('binds the label to the input and shows description and error', () => {
    render(
      <FieldGroup>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" placeholder="you@example.com" aria-invalid />
          <FieldDescription>We never share it.</FieldDescription>
          <FieldError errors={[{ message: 'Email is required' }]} />
        </Field>
      </FieldGroup>
    )
    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText('We never share it.')).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
  })
})
