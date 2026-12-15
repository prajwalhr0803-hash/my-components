/**
 * Actions demos: Button, Badge, Toggle, ToggleGroup, ButtonGroup,
 * Spinner, Kbd, and Direction.
 *
 * Each component block shows every variant, every size, and one
 * customization (className override or a render prop). The variant
 * arrays are `as const` so TypeScript checks each value against the
 * component's VariantProps from its types.ts file.
 */
import {
  ArrowRightIcon,
  BoldIcon,
  ItalicIcon,
  PlusIcon,
  SearchIcon,
  UnderlineIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import { DirectionProvider, useDirection } from "@/components/ui/direction"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ComponentBlock, DemoRow, Section } from "./Section"

const buttonVariantsList = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "link",
] as const

const badgeVariantsList = [
  "default",
  "secondary",
  "destructive",
  "outline",
  "ghost",
  "link",
] as const

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Prints the direction supplied by DirectionProvider. */
function DirectionProbe() {
  // useDirection returns "ltr" or "rtl" from context. It renders no DOM.
  const dir = useDirection()
  return <span>Current direction: {dir}</span>
}

export function ActionsShowcase() {
  return (
    <Section
      id="actions"
      title="Actions"
      description="Buttons, badges, toggles, and small action controls. Variants come from cva groups in each component file."
    >
      <ComponentBlock title="Button">
        <DemoRow label="Variants">
          {buttonVariantsList.map((variant) => (
            <Button key={variant} variant={variant}>
              {capitalize(variant)}
            </Button>
          ))}
        </DemoRow>
        <DemoRow label="Sizes">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </DemoRow>
        <DemoRow label="Icon sizes">
          <Button size="icon-xs" aria-label="Add item small">
            <PlusIcon />
          </Button>
          <Button size="icon-sm" aria-label="Add item">
            <PlusIcon />
          </Button>
          <Button size="icon" aria-label="Add item large">
            <PlusIcon />
          </Button>
          <Button size="icon-lg" aria-label="Add item extra large">
            <PlusIcon />
          </Button>
        </DemoRow>
        <DemoRow label="Icons inside">
          <Button variant="outline">
            <SearchIcon data-icon="inline-start" />
            Search
          </Button>
          <Button>
            Continue
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </DemoRow>
        <DemoRow label="As link and custom class">
          {/* nativeButton={false} + render={<a/>} renders an anchor
              with button styles. className merges last via cn(). */}
          <Button nativeButton={false} render={<a href="#actions" />}>
            Link button
          </Button>
          <Button className="h-11 rounded-full px-6">Custom pill</Button>
          <Button disabled>Disabled</Button>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Badge">
        <DemoRow label="Variants">
          {badgeVariantsList.map((variant) => (
            <Badge key={variant} variant={variant}>
              {capitalize(variant)}
            </Badge>
          ))}
        </DemoRow>
        <DemoRow label="Custom">
          <Badge className="rounded-full px-3">Custom badge</Badge>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Toggle">
        <DemoRow label="Variants and sizes">
          <Toggle aria-label="Bold" defaultPressed>
            <BoldIcon />
          </Toggle>
          <Toggle variant="outline" aria-label="Italic" size="sm">
            <ItalicIcon />
          </Toggle>
          <Toggle variant="outline" aria-label="Underline" size="lg">
            <UnderlineIcon />
          </Toggle>
          <Toggle aria-label="Disabled toggle" disabled>
            <BoldIcon />
          </Toggle>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="ToggleGroup">
        <DemoRow label="Single selection">
          <ToggleGroup defaultValue={["left"]} aria-label="Text alignment">
            <ToggleGroupItem value="left" aria-label="Align left">Left</ToggleGroupItem>
            <ToggleGroupItem value="center" aria-label="Align center">Center</ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Align right">Right</ToggleGroupItem>
          </ToggleGroup>
        </DemoRow>
        <DemoRow label="Multiple selection">
          <ToggleGroup multiple defaultValue={["bold"]} aria-label="Text style">
            <ToggleGroupItem value="bold" aria-label="Bold style"><BoldIcon /></ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic style"><ItalicIcon /></ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="Underline style"><UnderlineIcon /></ToggleGroupItem>
          </ToggleGroup>
        </DemoRow>
        <DemoRow label="Outline, small, and vertical">
          {/* variant/size on the group flow to items through context. */}
          <ToggleGroup variant="outline" size="sm" orientation="vertical" defaultValue={["top"]} aria-label="Vertical group">
            <ToggleGroupItem value="top" aria-label="Top">Top</ToggleGroupItem>
            <ToggleGroupItem value="bottom" aria-label="Bottom">Bottom</ToggleGroupItem>
          </ToggleGroup>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="ButtonGroup">
        <DemoRow label="Horizontal">
          <ButtonGroup orientation="horizontal">
            <Button variant="outline">Copy</Button>
            <Button variant="outline">Paste</Button>
            <Button variant="outline">Cut</Button>
          </ButtonGroup>
        </DemoRow>
        <DemoRow label="With text and separator">
          <ButtonGroup>
            <ButtonGroupText>USD</ButtonGroupText>
            <Button variant="outline">$</Button>
            <ButtonGroupSeparator orientation="vertical" />
            <Button variant="outline">€</Button>
          </ButtonGroup>
        </DemoRow>
        <DemoRow label="Vertical">
          <ButtonGroup orientation="vertical">
            <Button variant="outline">Zoom in</Button>
            <Button variant="outline">Zoom out</Button>
          </ButtonGroup>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Spinner">
        <DemoRow label="Sizes and colors">
          <Spinner />
          <Spinner className="size-6 text-primary" />
          <Spinner className="size-8 text-muted-foreground" />
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner /> Loading data…
          </span>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Kbd">
        <DemoRow label="Keys">
          <Kbd>⌘</Kbd>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
          <Kbd>Esc</Kbd>
          <KbdGroup>
            <Kbd>Shift</Kbd>
            <Kbd>Tab</Kbd>
          </KbdGroup>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Direction">
        <DemoRow label="Provider supplies rtl context">
          <div className="rounded-lg border p-3 text-sm">
            <DirectionProvider direction="rtl">
              <DirectionProbe />
            </DirectionProvider>
          </div>
          <div className="rounded-lg border p-3 text-sm">
            <DirectionProvider>
              <DirectionProbe />
            </DirectionProvider>
          </div>
        </DemoRow>
      </ComponentBlock>
    </Section>
  )
}
