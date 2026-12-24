import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { DrawPath, type DrawPathLeg } from "@/components/ui/draw-path"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { ParallaxLayer, ParallaxLayers } from "@/components/ui/parallax-layers"
import { ScrollScene, ScrollSceneStage } from "@/components/ui/scroll-scene"
import {
  ArrowUpRightIcon,
  LayersIcon,
  MessageSquareIcon,
  SquareIcon,
} from "lucide-react"

const pointerRoute: DrawPathLeg[] = [
  {
    d: "M200 420 C 320 400, 380 340, 480 330",
    title: "Reach the trigger",
    body: "The pointer settles on the action.",
    value: 1,
  },
  {
    d: "M480 330 C 620 320, 640 240, 780 230",
    title: "Open the menu",
    body: "A list takes focus under it.",
    value: 1,
  },
  {
    d: "M780 230 C 880 220, 900 300, 960 330",
    title: "Pick an item",
    body: "The menu closes on the choice.",
    value: 1,
  },
  {
    d: "M960 330 C 1000 350, 1010 400, 1040 430",
    title: "Commit",
    body: "The stack settles back.",
    value: 1,
  },
]

function App() {
  return (
    <main className="bg-background text-foreground">
      <header className="mx-auto max-w-5xl px-6 py-24">
        <h1 className="max-w-2xl text-5xl leading-[1.1] font-semibold tracking-[-0.02em] text-balance">
          Every screen is a stack of surfaces.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Scroll to pull the stack apart by depth, then follow one pointer
          through it. Two pinned scenes, one requestAnimationFrame loop, no
          re-renders while you scroll.
        </p>
      </header>

      <ScrollScene
        length={3}
        aria-label="The interface stack, pulled apart by depth"
      >
        <ScrollSceneStage>
          <ParallaxLayers>
            <ParallaxLayer
              depth={0.12}
              distance={90}
              scale={[1, 0.96]}
              className="grid place-items-center px-6"
            >
              <Card className="w-full max-w-md translate-y-16 shadow-sm">
                <CardHeader>
                  <CardTitle>Workspace</CardTitle>
                  <CardDescription>
                    Everything above this card is a surface too.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  <Field>
                    <FieldLabel htmlFor="workspace-name">Name</FieldLabel>
                    <Input id="workspace-name" defaultValue="my-ui" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="workspace-url">
                      Registry URL
                    </FieldLabel>
                    <Input id="workspace-url" defaultValue="ui.local/r" />
                  </Field>
                </CardContent>
                <CardFooter>
                  <Button size="sm" className="w-full">
                    Save workspace
                  </Button>
                </CardFooter>
              </Card>
            </ParallaxLayer>

            <ParallaxLayer
              depth={0.45}
              distance={90}
              className="grid place-items-center px-6"
            >
              <div className="w-full max-w-sm">
                <Command className="border shadow-lg">
                  <CommandInput placeholder="Jump to a surface…" />
                  <CommandList>
                    <CommandGroup heading="Surfaces">
                      <CommandItem>
                        <LayersIcon />
                        Stack
                        <CommandShortcut>⌘S</CommandShortcut>
                      </CommandItem>
                      <CommandItem>
                        <SquareIcon />
                        Sheet
                        <CommandShortcut>⌘H</CommandShortcut>
                      </CommandItem>
                      <CommandItem>
                        <MessageSquareIcon />
                        Message
                        <CommandShortcut>⌘M</CommandShortcut>
                      </CommandItem>
                    </CommandGroup>
                  </CommandList>
                </Command>
              </div>
            </ParallaxLayer>

            <ParallaxLayer
              depth={0.8}
              distance={90}
              scale={[1, 1.12]}
              className="grid place-items-center"
            >
              <div className="flex -translate-y-20 items-center gap-2 rounded-full border bg-popover p-1.5 pl-2 shadow-xl">
                <Button size="sm" className="rounded-full">
                  Deploy
                  <ArrowUpRightIcon />
                </Button>
                <KbdGroup>
                  <Kbd>⌘</Kbd>
                  <Kbd>↵</Kbd>
                </KbdGroup>
                <Badge variant="secondary">v2</Badge>
              </div>
            </ParallaxLayer>
          </ParallaxLayers>
        </ScrollSceneStage>
      </ScrollScene>

      <section className="mx-auto max-w-5xl px-6 py-40">
        <p className="max-w-xl text-2xl tracking-[-0.02em] text-pretty">
          Nothing here runs on a timer. The scrollbar is the clock: the page
          sits still, the menu moves a little, the action moves most, and the
          pointer below only moves when you do.
        </p>
      </section>

      <ScrollScene length={3} aria-label="One pointer's path through the stack">
        <ScrollSceneStage className="grid place-items-center px-6">
          <div className="w-full max-w-3xl">
            <DrawPath
              label="One pointer's path: reach the trigger, open the menu, pick an item, commit."
              legs={pointerRoute}
              valueFormat={(value) =>
                `Step ${Math.max(1, value)} of ${pointerRoute.length}`
              }
            />
          </div>
        </ScrollSceneStage>
      </ScrollScene>
    </main>
  )
}

export default App
