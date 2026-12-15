/**
 * carousel — public types.
 *
 * Each type is derived from the component signature with
 * ComponentProps. Change the signature in the component file and
 * the type follows. No prop list is copied here by hand.
 */
import type { ComponentProps } from "react"
import type useEmblaCarousel from "embla-carousel-react"
import type { UseEmblaCarouselType } from "embla-carousel-react"

import type { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "./carousel"

export type CarouselProps = ComponentProps<typeof Carousel>
export type CarouselContentProps = ComponentProps<typeof CarouselContent>
export type CarouselItemProps = ComponentProps<typeof CarouselItem>
export type CarouselPreviousProps = ComponentProps<typeof CarouselPrevious>
export type CarouselNextProps = ComponentProps<typeof CarouselNext>

// Embla carousel types. These come from the carousel library, not from
// the component signature, so they are defined here directly.
export type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
export type CarouselOptions = UseCarouselParameters[0]
export type CarouselPlugin = UseCarouselParameters[1]
