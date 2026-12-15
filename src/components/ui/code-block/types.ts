/**
 * code-block — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { CodeBlock, CodeBlockHeader, CodeBlockTitle, CodeBlockActions, CodeBlockCopyButton, CodeBlockContent, CodeBlockLine, CodeBlockFooter } from "./code-block"

export type CodeBlockProps = ComponentProps<typeof CodeBlock>
export type CodeBlockHeaderProps = ComponentProps<typeof CodeBlockHeader>
export type CodeBlockTitleProps = ComponentProps<typeof CodeBlockTitle>
export type CodeBlockActionsProps = ComponentProps<typeof CodeBlockActions>
export type CodeBlockCopyButtonProps = ComponentProps<typeof CodeBlockCopyButton>
export type CodeBlockContentProps = ComponentProps<typeof CodeBlockContent>
export type CodeBlockLineProps = ComponentProps<typeof CodeBlockLine>
export type CodeBlockFooterProps = ComponentProps<typeof CodeBlockFooter>
