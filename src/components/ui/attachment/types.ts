/**
 * attachment — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { Attachment, AttachmentGroup, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction, AttachmentTrigger } from "./attachment"

export type AttachmentProps = ComponentProps<typeof Attachment>
export type AttachmentGroupProps = ComponentProps<typeof AttachmentGroup>
export type AttachmentMediaProps = ComponentProps<typeof AttachmentMedia>
export type AttachmentContentProps = ComponentProps<typeof AttachmentContent>
export type AttachmentTitleProps = ComponentProps<typeof AttachmentTitle>
export type AttachmentDescriptionProps = ComponentProps<typeof AttachmentDescription>
export type AttachmentActionsProps = ComponentProps<typeof AttachmentActions>
export type AttachmentActionProps = ComponentProps<typeof AttachmentAction>
export type AttachmentTriggerProps = ComponentProps<typeof AttachmentTrigger>
