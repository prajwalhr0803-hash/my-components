/**
 * resizable — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"

import type { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./resizable"

export type ResizableHandleProps = ComponentProps<typeof ResizableHandle>
export type ResizablePanelProps = ComponentProps<typeof ResizablePanel>
export type ResizablePanelGroupProps = ComponentProps<typeof ResizablePanelGroup>
