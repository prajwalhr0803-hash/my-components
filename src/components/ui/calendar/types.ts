/**
 * calendar — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Calendar, CalendarDayButton } from "./calendar"

export type CalendarProps = ComponentProps<typeof Calendar>
export type CalendarDayButtonProps = ComponentProps<typeof CalendarDayButton>
