/**
 * progress — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue } from "./progress"

export type ProgressProps = ComponentProps<typeof Progress>
export type ProgressTrackProps = ComponentProps<typeof ProgressTrack>
export type ProgressIndicatorProps = ComponentProps<typeof ProgressIndicator>
export type ProgressLabelProps = ComponentProps<typeof ProgressLabel>
export type ProgressValueProps = ComponentProps<typeof ProgressValue>
