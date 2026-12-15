/**
 * Sample page shell.
 *
 * The page renders every component from src/components/ui with all
 * variants and customization examples. Demo code lives in
 * src/showcase/*.tsx. This file only owns the page frame: header,
 * theme toggle, intro, section order, and footer.
 *
 * Theme: the toggle adds or removes the `.dark` class on <html>.
 * CSS variables in src/index.css define light and dark values.
 * No theme state library is needed for this two-class switch.
 *
 * Embed mode: ?embed=1&device=mobile|tablet|desktop renders the
 * showcase sections without the header and without the responsive
 * frames. ResponsiveShowcase loads this mode inside device-width
 * iframes. Media queries then respond to the frame width.
 */
import { useEffect, useState } from "react"
import { MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ActionsShowcase } from "./showcase/ActionsShowcase"
import { ChatShowcase } from "./showcase/ChatShowcase"
import { FeedbackShowcase } from "./showcase/FeedbackShowcase"
import { FormsShowcase } from "./showcase/FormsShowcase"
import { LayoutShowcase } from "./showcase/LayoutShowcase"
import { BrandShowcase } from "./showcase/BrandShowcase"
import { CompThemeShowcase } from "./showcase/CompThemeShowcase"
import { NavigationShowcase } from "./showcase/NavigationShowcase"
import { ResponsiveShowcase } from "./showcase/ResponsiveShowcase"
import { ThemeShowcase } from "./showcase/ThemeShowcase"
import type { BaseColorId } from "./showcase/types"

/** Showcase sections in page order. Embed mode reuses this list. */
const SHOWCASE_SECTIONS = [
  ActionsShowcase,
  FormsShowcase,
  FeedbackShowcase,
  NavigationShowcase,
  LayoutShowcase,
  ChatShowcase,
] as const

/** Anchor links for the sticky header nav. */
const NAV_LINKS = [
  { href: "#responsive", label: "Responsive" },
  { href: "#theme", label: "Themes" },
  { href: "#actions", label: "Actions" },
  { href: "#forms", label: "Forms" },
  { href: "#feedback", label: "Feedback" },
  { href: "#navigation", label: "Navigation" },
  { href: "#layout", label: "Layout" },
  { href: "#chat", label: "Chat" },
] as const

/** Embed device labels. The device param selects the frame name. */
const EMBED_LABELS: Record<string, { title: string; detail: string }> = {
  mobile: {
    title: "Mobile preview",
    detail: "375px viewport. Scroll to browse every section at phone width.",
  },
  tablet: {
    title: "Tablet preview",
    detail: "768px viewport. Scroll to browse every section at tablet width.",
  },
  desktop: {
    title: "Desktop preview",
    detail: "Full width viewport. Scroll to browse every section.",
  },
}

function App() {
  const [dark, setDark] = useState(false)
  const [baseColor, setBaseColor] = useState<BaseColorId>("neutral")

  // Keep the <html> class in sync with state. Tailwind's dark variant
  // in index.css applies styles under the .dark ancestor.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  // Base color themes key off data-theme on <html>. Token blocks for
  // slate and stone live in src/index.css after the neutral defaults.
  useEffect(() => {
    document.documentElement.dataset.theme = baseColor
  }, [baseColor])

  // Embed mode serves the responsive device frames. It renders the
  // same sections with a small header. It must not render the frames
  // again, or frames nest forever.
  const params = new URLSearchParams(window.location.search)
  if (params.has("embed")) {
    const device = params.get("device") ?? "desktop"
    const label = EMBED_LABELS[device] ?? EMBED_LABELS.desktop
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="border-b px-4 py-3">
          <p className="font-medium">{label.title}</p>
          <p className="text-sm text-muted-foreground">{label.detail}</p>
        </div>
        <main className="mx-auto flex max-w-6xl flex-col gap-20 px-4 py-8">
          {SHOWCASE_SECTIONS.map((ShowcaseSection) => (
            <ShowcaseSection key={ShowcaseSection.name} />
          ))}
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
          <a href="#top" className="font-semibold tracking-tight">
            UI Components
          </a>
          <nav aria-label="Showcase sections" className="ml-auto hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <Button key={link.href} variant="ghost" size="sm" nativeButton={false} render={<a href={link.href} />}>
                {link.label}
              </Button>
            ))}
          </nav>
          <Button
            variant="outline"
            size="icon-sm"
            className="ml-auto md:ml-2"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setDark((value) => !value)}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </Button>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 py-10">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            Every component, variant, and customization option
          </h1>
          <p className="mt-2 text-muted-foreground text-pretty">
            This page renders all 63 components from src/components/ui. Each block shows
            variants, sizes, states, and a className or render-prop customization.
            The first section frames the page at tablet and mobile widths.
            See docs/COMPONENTS.md for install and usage, and AGENTS.md for the
            AI agent guide.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-20">
          <ResponsiveShowcase />
          <ThemeShowcase activeBaseColor={baseColor} onApplyBaseColor={setBaseColor} />
          <BrandShowcase />
          <CompThemeShowcase />
          {SHOWCASE_SECTIONS.map((ShowcaseSection) => (
            <ShowcaseSection key={ShowcaseSection.name} />
          ))}
        </div>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6 text-sm text-muted-foreground">
          <p>Run tests with npm test. Run the dev server with npm run dev.</p>
          <p>Component source: src/components/ui/&lt;name&gt;/. Types: types.ts in each folder.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
