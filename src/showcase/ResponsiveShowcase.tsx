/**
 * Responsive preview demos: desktop, tablet, and mobile frames.
 *
 * Why iframes: Tailwind breakpoints (sm:, md:) respond to viewport
 * width. A narrow div does not change the viewport width, so it
 * cannot trigger mobile styles. An iframe at 375px does.
 *
 * Each frame loads this same app with ?embed=1. App.tsx renders
 * embed mode without these frames, so frames never nest.
 * Frames scroll internally. Height stays fixed at 560px.
 */
import { MonitorIcon, SmartphoneIcon, TabletIcon } from "lucide-react"

import { ComponentBlock, Section } from "./Section"
import type { DeviceFrameProps } from "./types"

/**
 * One labelled device frame.
 * The iframe width is the viewport width for CSS media queries.
 * Desktop uses full width (width null). Tablet and mobile center.
 */
function DeviceFrame({ label, viewportLabel, width, src, icon }: DeviceFrameProps) {
  return (
    <div className="w-full">
      <div className="flex items-center gap-2 rounded-t-lg border border-b-0 bg-muted/50 px-3 py-2 text-sm">
        {icon}
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">{viewportLabel}</span>
      </div>
      <div className="overflow-x-auto">
        <iframe
          title={`${label} preview of all components at ${viewportLabel}`}
          src={src}
          style={width ? { width } : undefined}
          className={
            width
              ? "mx-auto block h-[560px] max-w-full border bg-background"
              : "block h-[560px] w-full border bg-background"
          }
        />
      </div>
    </div>
  )
}

export function ResponsiveShowcase() {
  return (
    <Section
      id="responsive"
      title="Responsive preview"
      description="The same components at desktop, tablet, and mobile viewport widths. Frames are real iframes, so media queries respond to each frame. Scroll inside a frame to browse all sections at that width."
    >
      <ComponentBlock title="Device frames">
        <div className="flex flex-col gap-8">
          <DeviceFrame
            label="Desktop"
            viewportLabel="Full width"
            width={null}
            src="/?embed=1&device=desktop"
            icon={<MonitorIcon aria-hidden="true" className="size-4" />}
          />
          <DeviceFrame
            label="Tablet"
            viewportLabel="768px viewport"
            width={768}
            src="/?embed=1&device=tablet"
            icon={<TabletIcon aria-hidden="true" className="size-4" />}
          />
          <DeviceFrame
            label="Mobile"
            viewportLabel="375px viewport"
            width={375}
            src="/?embed=1&device=mobile"
            icon={<SmartphoneIcon aria-hidden="true" className="size-4" />}
          />
        </div>
        <p className="max-w-2xl text-sm text-muted-foreground text-pretty">
          How to reuse this pattern in your app: render the page at a fixed iframe
          width for design review, or test the real device widths (375px mobile,
          768px tablet) when you ship responsive changes. See docs/COMPONENTS.md
          section 5.
        </p>
      </ComponentBlock>
    </Section>
  )
}
