/**
 * questionnaire — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoiceDescription, QuestionnaireChoices, QuestionnaireDescription, QuestionnaireError, QuestionnaireInput, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSkip, QuestionnaireSubmit, QuestionnaireTitle } from "./questionnaire"

export type QuestionnaireProps = ComponentProps<typeof Questionnaire>
export type QuestionnaireActionsProps = ComponentProps<typeof QuestionnaireActions>
export type QuestionnaireChoiceProps = ComponentProps<typeof QuestionnaireChoice>
export type QuestionnaireChoiceDescriptionProps = ComponentProps<typeof QuestionnaireChoiceDescription>
export type QuestionnaireChoicesProps = ComponentProps<typeof QuestionnaireChoices>
export type QuestionnaireDescriptionProps = ComponentProps<typeof QuestionnaireDescription>
export type QuestionnaireErrorProps = ComponentProps<typeof QuestionnaireError>
export type QuestionnaireInputProps = ComponentProps<typeof QuestionnaireInput>
export type QuestionnaireItemProps = ComponentProps<typeof QuestionnaireItem>
export type QuestionnaireNextProps = ComponentProps<typeof QuestionnaireNext>
export type QuestionnairePreviousProps = ComponentProps<typeof QuestionnairePrevious>
export type QuestionnaireProgressProps = ComponentProps<typeof QuestionnaireProgress>
export type QuestionnaireSkipProps = ComponentProps<typeof QuestionnaireSkip>
export type QuestionnaireSubmitProps = ComponentProps<typeof QuestionnaireSubmit>
export type QuestionnaireTitleProps = ComponentProps<typeof QuestionnaireTitle>
