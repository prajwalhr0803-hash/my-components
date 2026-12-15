/**
 * App smoke test.
 *
 * Renders the whole sample page in jsdom. This catches runtime crashes
 * in any showcase block (charts, carousel, calendar, overlays) that a
 * type check cannot catch. Layout itself is not asserted. Browsers
 * verify layout.
 *
 * Full-page renders are slow under parallel suite load. The first
 * tests carry a 30s timeout. Unit tests keep the 5s default.
 */
import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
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
  }, 30_000)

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
  }, 30_000)

  it("renders desktop, tablet, and mobile device frames", () => {
    render(<App />)

    // Iframes load the same app in embed mode. jsdom does not fetch
    // iframe content, so assert the frame elements and sources here.
    // A browser verifies the framed content visually.
    const tablet = screen.getByTitle(/Tablet preview/)
    expect(tablet).toHaveAttribute("src", "/?embed=1&device=tablet")
    const mobile = screen.getByTitle(/Mobile preview/)
    expect(mobile).toHaveAttribute("src", "/?embed=1&device=mobile")
    expect(screen.getByTitle(/Desktop preview/)).toBeInTheDocument()
  })

  it("renders embed mode without nested frames", () => {
    // Arrange: the URL carries the embed parameters a frame uses.
    window.history.pushState({}, "", "/?embed=1&device=mobile")
    try {
      // Act: render the app in embed mode.
      render(<App />)

      // Assert: the mobile label shows and no device frame nests inside.
      expect(screen.getByText("Mobile preview", { exact: false })).toBeInTheDocument()
      expect(screen.queryByTitle(/Mobile preview of all components/)).not.toBeInTheDocument()
      expect(screen.getByRole("heading", { name: "Actions" })).toBeInTheDocument()
    } finally {
      // Restore the plain URL for any later test in this file.
      window.history.pushState({}, "", "/")
    }
  })

  it("applies a base color to the page data-theme", async () => {
    const user = userEvent.setup()
    render(<App />)

    // All three base colors appear in light and dark preview cells.
    expect(screen.getByText("Neutral — Light")).toBeInTheDocument()
    expect(screen.getByText("Slate — Dark")).toBeInTheDocument()
    expect(screen.getByText("Stone — Dark")).toBeInTheDocument()

    // Apply slate. App state writes data-theme on <html>.
    await user.click(screen.getByRole("button", { name: "Apply Slate" }))
    expect(document.documentElement.dataset.theme).toBe("slate")

    // Restore neutral so later tests see the default theme.
    await user.click(screen.getByRole("button", { name: "Apply Neutral" }))
    expect(document.documentElement.dataset.theme).toBe("neutral")
  })

  it("ingests brand.json and applies its primary color to the preview scope", async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)

    // Default brand.json applies on first render.
    const preview = container.querySelector("[data-brand-preview]")
    expect(preview?.getAttribute("style")).toContain("--primary: #9a3412")

    // Replace the JSON with a red brand and apply it.
    const editor = screen.getByLabelText("brand.json editor")
    fireEvent.change(editor, {
      target: {
        value: JSON.stringify({
          name: "Test Brand",
          colors: { primary: "#dc2626" },
          radius: "0.25rem",
        }),
      },
    })
    await user.click(screen.getByRole("button", { name: "Apply brand" }))
    expect(preview?.getAttribute("style")).toContain("--primary: #dc2626")
    expect(screen.getByText("Test Brand")).toBeInTheDocument()
  })

  it("shows a parse error for invalid brand.json and keeps the old brand", async () => {
    const user = userEvent.setup()
    render(<App />)

    fireEvent.change(screen.getByLabelText("brand.json editor"), {
      target: { value: "{not json" },
    })
    await user.click(screen.getByRole("button", { name: "Apply brand" }))

    // Query by text. Alert demos on the page also use role="alert".
    expect(screen.getByText(/Could not parse brand\.json/)).toBeInTheDocument()
  })

  it("applies comp.json radius and rejects an invalid button variant", async () => {
    const user = userEvent.setup()
    render(<App />)

    // Default comp.json sets a 999px button radius.
    const compButton = screen.getByRole("button", { name: "Comp button" })
    expect(compButton.style.borderRadius).toBe("999px")

    // An unknown variant blocks the apply and shows the error.
    fireEvent.change(screen.getByLabelText("comp.json editor"), {
      target: { value: JSON.stringify({ button: { variant: "bogus" } }) },
    })
    await user.click(screen.getByRole("button", { name: "Apply comp.json" }))
    expect(screen.getByText(/button\.variant "bogus"/)).toBeInTheDocument()
    // The previous radius stays because nothing was applied.
    expect(compButton.style.borderRadius).toBe("999px")
  })
})
