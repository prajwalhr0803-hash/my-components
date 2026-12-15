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
 */
import { useEffect, useState } from "react"
import { MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ActionsShowcase } from "./showcase/ActionsShowcase"
import { ChatShowcase } from "./showcase/ChatShowcase"
import { FeedbackShowcase } from "./showcase/FeedbackShowcase"
import { FormsShowcase } from "./showcase/FormsShowcase"
import { LayoutShowcase } from "./showcase/LayoutShowcase"
import { NavigationShowcase } from "./showcase/NavigationShowcase"

/** Anchor links for the sticky header nav. */
const NAV_LINKS = [
  { href: "#actions", label: "Actions" },
  { href: "#forms", label: "Forms" },
  { href: "#feedback", label: "Feedback" },
  { href: "#navigation", label: "Navigation" },
  { href: "#layout", label: "Layout" },
  { href: "#chat", label: "Chat" },
] as const

function App() {
  const [dark, setDark] = useState(false)

  // Keep the <html> class in sync with state. Tailwind's dark variant
  // in index.css applies styles under the .dark ancestor.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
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
            See docs/COMPONENTS.md for install and usage, and AGENTS.md for the
            AI agent guide.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-20">
          <ActionsShowcase />
          <FormsShowcase />
          <FeedbackShowcase />
          <NavigationShowcase />
          <LayoutShowcase />
          <ChatShowcase />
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
