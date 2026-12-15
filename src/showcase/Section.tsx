/**
 * Shared sample-page layout pieces.
 *
 * Section is one top-level group (Actions, Forms, and so on).
 * ComponentBlock is one component demo block with a heading.
 * DemoRow is one labelled row of variants.
 *
 * Every showcase file composes these three pieces. That keeps the
 * spacing and heading styles in one place. No demo logic lives here.
 */
import type { ComponentBlockProps, DemoRowProps, SectionProps } from "./types"

/** One top-level section with heading, description, and demo blocks. */
export function Section({ id, title, description, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-semibold tracking-tight text-balance">{title}</h2>
      {description ? (
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground text-pretty">{description}</p>
      ) : null}
      <div className="mt-6 flex flex-col gap-10">{children}</div>
    </section>
  )
}

/** One component demo block. The heading names the component. */
export function ComponentBlock({ title, children }: ComponentBlockProps) {
  return (
    <div>
      <h3 className="text-base font-semibold">{title}</h3>
      <div className="mt-4 flex flex-col gap-5">{children}</div>
    </div>
  )
}

/** One labelled row of variants or states for a component. */
export function DemoRow({ label, children }: DemoRowProps) {
  return (
    <div>
      {label ? (
        <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {label}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}
