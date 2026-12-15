/**
 * App smoke test.
 *
 * Renders the whole sample page in jsdom. This catches runtime crashes
 * in any showcase block (charts, carousel, calendar, overlays) that a
 * type check cannot catch. Layout itself is not asserted. Browsers
 * verify layout.
 */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import App from "./App"

describe("App sample page", () => {
  it("renders the page heading and every section heading", () => {
    render(<App />)

    expect(
      screen.getByRole("heading", {
        name: "Every component, variant, and customization option",
      })
    ).toBeInTheDocument()

    // One h2 per showcase group in src/showcase.
    for (const title of ["Actions", "Forms", "Feedback and overlays", "Navigation and menus", "Layout and data", "Chat and AI surfaces"]) {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument()
    }
  })

  it("renders component blocks from all groups", () => {
    render(<App />)

    // Spot-check one block per showcase file. Full per-component
    // behavior is covered by the tests in each component folder.
    expect(screen.getByRole("heading", { name: "Button" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Input" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Dialog" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Tabs" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Chart" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Bubble" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Questionnaire" })).toBeInTheDocument()
  })
})
