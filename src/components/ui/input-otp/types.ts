/**
 * input-otp — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "./input-otp"

export type InputOTPProps = ComponentProps<typeof InputOTP>
export type InputOTPGroupProps = ComponentProps<typeof InputOTPGroup>
export type InputOTPSlotProps = ComponentProps<typeof InputOTPSlot>
export type InputOTPSeparatorProps = ComponentProps<typeof InputOTPSeparator>
