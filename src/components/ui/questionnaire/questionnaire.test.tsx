/**
 * questionnaire tests.
 * Checks choice selection and first-item Previous state.
 * Run: npx vitest run src/components/ui/questionnaire/questionnaire.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireTitle,
} from './questionnaire'

describe('Questionnaire', () => {
  it('selects a radio choice and hides Previous on the first item', async () => {
    const user = userEvent.setup()
    render(
      <Questionnaire items={[{ name: 'drink', choices: [{ value: 'tea' }, { value: 'coffee' }] }]}>
        <QuestionnaireItem name="drink">
          <QuestionnaireTitle>Pick a drink</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="tea">Tea</QuestionnaireChoice>
            <QuestionnaireChoice value="coffee">Coffee</QuestionnaireChoice>
          </QuestionnaireChoices>
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext />
        </QuestionnaireActions>
      </Questionnaire>
    )
    expect(screen.getByText('Pick a drink')).toBeInTheDocument()
    // Previous is not rendered on the first item (navigation visible=false).
    expect(screen.queryByRole('button', { name: 'Previous' })).not.toBeInTheDocument()
    await user.click(screen.getByText('Tea'))
    expect(screen.getByRole('radio', { name: 'Tea' })).toBeChecked()
  })
})
