/**
 * Layout demos: Card, Avatar, AspectRatio, Separator, ScrollArea,
 * Resizable, Carousel, Chart, Accordion, Collapsible, Table, Empty,
 * Item, and CodeBlock.
 */
import { useState } from "react"
import {
  BarChart3Icon,
  BellIcon,
  ChevronsUpDownIcon,
  FolderOpenIcon,
  ImageIcon,
  MailIcon,
  PlusIcon,
} from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ComponentBlock, DemoRow, Section } from "./Section"

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
]

const chartConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

/** Stateful collapsible demo so the trigger icon can react to open state. */
function CollapsibleDemo() {
  const [open, setOpen] = useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-80 rounded-lg border p-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">@peduarte starred 3 repositories</p>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Toggle details" />}>
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <p className="pt-2 text-sm text-muted-foreground">
          @radix-ui/primitives, @base-ui/react, and shadcn-ui/ui. Open is {String(open)}.
        </p>
      </CollapsibleContent>
    </Collapsible>
  )
}

export function LayoutShowcase() {
  return (
    <Section
      id="layout"
      title="Layout and data"
      description="Containers, media, charts, and tables. Size these with className width and height utilities."
    >
      <ComponentBlock title="Card">
        <DemoRow label="Composition with action">
          <Card className="w-80">
            <CardHeader>
              <CardTitle>Deploy preview</CardTitle>
              <CardDescription>Production environment</CardDescription>
              <CardAction>
                <Button size="sm" variant="outline">Open</Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Build finished in 42 seconds.</p>
            </CardContent>
            <CardFooter>
              <Button size="sm">Publish</Button>
            </CardFooter>
          </Card>
        </DemoRow>
        <DemoRow label="Custom class">
          <Card className="w-80 border-primary/40 bg-muted/40">
            <CardContent className="pt-0">
              <p className="text-sm">Custom border and background from className.</p>
            </CardContent>
          </Card>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Avatar">
        <DemoRow label="Sizes">
          <Avatar size="sm"><AvatarFallback>S</AvatarFallback></Avatar>
          <Avatar><AvatarFallback>AD</AvatarFallback></Avatar>
          <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
        </DemoRow>
        <DemoRow label="Group and badge">
          <AvatarGroup>
            <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>BO</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>CY</AvatarFallback></Avatar>
            <AvatarGroupCount>+5</AvatarGroupCount>
          </AvatarGroup>
          <Avatar>
            <AvatarFallback>AD</AvatarFallback>
            <AvatarBadge />
          </Avatar>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="AspectRatio">
        <DemoRow label="16:9 and 1:1">
          <AspectRatio ratio={16 / 9} className="w-64 rounded-lg bg-muted">
            <div className="flex size-full items-center justify-center text-sm text-muted-foreground">16:9</div>
          </AspectRatio>
          <AspectRatio ratio={1} className="w-32 rounded-lg bg-muted">
            <div className="flex size-full items-center justify-center text-sm text-muted-foreground">1:1</div>
          </AspectRatio>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Separator">
        <DemoRow label="Horizontal between text">
          <div className="flex w-80 items-center gap-3 text-sm text-muted-foreground">
            <Separator className="flex-1" />
            Or
            <Separator className="flex-1" />
          </div>
        </DemoRow>
        <DemoRow label="Vertical">
          <div className="flex h-8 items-center gap-3 text-sm">
            <span>Blog</span>
            <Separator orientation="vertical" />
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>Source</span>
          </div>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="ScrollArea">
        <DemoRow label="Vertical list">
          <ScrollArea className="h-44 w-56 rounded-lg border">
            <div className="p-3">
              <p className="mb-2 text-sm font-medium">Months</p>
              {months.map((month) => (
                <p key={month} className="py-1 text-sm text-muted-foreground">{month}</p>
              ))}
            </div>
          </ScrollArea>
        </DemoRow>
        <DemoRow label="Horizontal scroll">
          <ScrollArea className="w-72 rounded-lg border whitespace-nowrap">
            <div className="flex w-max gap-4 p-3">
              {["React", "Tailwind", "Base UI", "Vite", "TypeScript", "Vitest"].map((tag) => (
                <span key={tag} className="text-sm">{tag}</span>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Resizable">
        <DemoRow label="Horizontal">
          <ResizablePanelGroup orientation="horizontal" className="h-44 w-96 rounded-lg border">
            <ResizablePanel defaultSize={60}>
              <div className="flex h-full items-center justify-center text-sm">Left panel</div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={40}>
              <div className="flex h-full items-center justify-center text-sm">Right panel</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </DemoRow>
        <DemoRow label="Vertical">
          <ResizablePanelGroup orientation="vertical" className="h-64 w-96 rounded-lg border">
            <ResizablePanel defaultSize={50}>
              <div className="flex h-full items-center justify-center text-sm">Top panel</div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={50}>
              <div className="flex h-full items-center justify-center text-sm">Bottom panel</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Carousel">
        <DemoRow label="Horizontal">
          <Carousel className="w-80">
            <CarouselContent>
              {[1, 2, 3].map((n) => (
                <CarouselItem key={n}>
                  <div className="flex h-36 items-center justify-center rounded-lg border bg-muted text-lg font-medium">
                    Slide {n}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </DemoRow>
        <DemoRow label="Vertical">
          <Carousel orientation="vertical" className="h-52 w-80">
            <CarouselContent className="h-52">
              {[1, 2, 3].map((n) => (
                <CarouselItem key={n} className="basis-1/2">
                  <div className="flex h-full items-center justify-center rounded-lg border bg-muted text-lg font-medium">
                    Vertical {n}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Chart">
        <DemoRow label="Bar chart with tooltip and legend">
          <ChartContainer config={chartConfig} className="h-[240px] w-full max-w-lg">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
              <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
            </BarChart>
          </ChartContainer>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Accordion">
        <DemoRow label="Three items">
          <Accordion defaultValue={["one"]} className="w-96">
            <AccordionItem value="one">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>Yes. It follows the ARIA accordion pattern.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="two">
              <AccordionTrigger>Can I change the style?</AccordionTrigger>
              <AccordionContent>Yes. Override classes with className or edit the cva variants.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="three">
              <AccordionTrigger>Can two panels open?</AccordionTrigger>
              <AccordionContent>Pass multiple type support from Base UI with defaultValue as an array.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Collapsible">
        <DemoRow label="Controlled open state">
          <CollapsibleDemo />
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Table">
        <DemoRow label="Caption and footer">
          <div className="w-full max-w-xl rounded-lg border">
            <Table>
              <TableCaption>A list of your recent invoices.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>INV-001</TableCell>
                  <TableCell>Paid</TableCell>
                  <TableCell className="text-right">$250.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>INV-002</TableCell>
                  <TableCell>Pending</TableCell>
                  <TableCell className="text-right">$150.00</TableCell>
                </TableRow>
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={2}>Total</TableCell>
                  <TableCell className="text-right">$400.00</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Empty">
        <DemoRow label="Icon media with action">
          <Empty className="w-80 border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FolderOpenIcon />
              </EmptyMedia>
              <EmptyTitle>No projects yet</EmptyTitle>
              <EmptyDescription>Create your first project to get started.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="sm">
                <PlusIcon />
                New project
              </Button>
            </EmptyContent>
          </Empty>
        </DemoRow>
        <DemoRow label="Default media">
          <Empty className="w-80 border">
            <EmptyHeader>
              <EmptyMedia>
                <BarChart3Icon />
              </EmptyMedia>
              <EmptyTitle>No data</EmptyTitle>
              <EmptyDescription>Data will appear here after the first run.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Item">
        <DemoRow label="Variants and sizes">
          <ItemGroup className="w-96">
            <Item variant="outline" size="sm">
              <ItemMedia variant="icon"><BellIcon /></ItemMedia>
              <ItemContent>
                <ItemTitle>Outline small</ItemTitle>
                <ItemDescription>Variant outline, size sm.</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button size="sm" variant="outline">Open</Button>
              </ItemActions>
            </Item>
            <Item variant="muted">
              <ItemMedia variant="icon"><MailIcon /></ItemMedia>
              <ItemContent>
                <ItemTitle>Muted default</ItemTitle>
                <ItemDescription>Variant muted, size default.</ItemDescription>
              </ItemContent>
            </Item>
          </ItemGroup>
        </DemoRow>
        <DemoRow label="Image media">
          <Item className="w-96">
            <ItemMedia variant="image">
              <img src="https://picsum.photos/seed/ui/64/64" alt="Random nature thumbnail" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Photo item</ItemTitle>
              <ItemDescription>Media variant image holds a real img.</ItemDescription>
            </ItemContent>
          </Item>
        </DemoRow>
        <DemoRow label="Icon media caption">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <ImageIcon className="size-4" /> ItemMedia variants: default, icon, image.
          </p>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="CodeBlock">
        <DemoRow label="Default with copy button">
          <CodeBlock className="w-full max-w-xl">
            <CodeBlockHeader>
              <CodeBlockTitle>button.tsx</CodeBlockTitle>
              <CodeBlockCopyButton value="const answer = 42" />
            </CodeBlockHeader>
            <CodeBlockContent lineNumbers>{"const answer = 42\nconsole.log(answer)"}</CodeBlockContent>
            <CodeBlockFooter>
              <span>TypeScript</span>
            </CodeBlockFooter>
          </CodeBlock>
        </DemoRow>
        <DemoRow label="Small destructive with line variants">
          <CodeBlock variant="destructive" size="sm" className="w-full max-w-xl">
            <CodeBlockContent>
              <CodeBlockLine>unchanged line</CodeBlockLine>
              <CodeBlockLine variant="added">added line</CodeBlockLine>
              <CodeBlockLine variant="removed">removed line</CodeBlockLine>
              <CodeBlockLine variant="highlighted">highlighted line</CodeBlockLine>
            </CodeBlockContent>
          </CodeBlock>
        </DemoRow>
      </ComponentBlock>
    </Section>
  )
}
