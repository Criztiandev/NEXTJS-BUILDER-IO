'use client'

import React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/atoms/carousel'
import { Badge } from '@/components/atoms/badge'
import { Form } from '@/components/atoms/form'
import InputWithButton from '@/components/molecules/form/input-with-button'

const formSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email.',
  }),
})

interface HeroSectionProps {
  badgeText?: string
  badgeDescription?: string
  headline?: string
  subheadline?: string
  ctaSubmitText?: string
  ctaPlaceholder?: string
  images?: {
    type?: 'upload' | 'url'
    image?: string
    url?: string
    altText?: string
  }[]
  infiniteScroll?: boolean
}

const HeroSection = ({
  badgeText = 'New',
  badgeDescription = 'AI integration for Automated Profile Generation',
  headline = 'Build a brand that is Owned by you!',
  subheadline = 'Get you most important link to share everything you can create, curate, & sell from your social media accoutns; make everything you create your promote searchable.',
  ctaSubmitText = 'Claim your link',
  ctaPlaceholder = 'Pick a @username',
  images = [],
  infiniteScroll = true,
}: HeroSectionProps) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
  }

  return (
    <div className="flex flex-col items-center justify-center overflow-hidden">
      <div className="my-12 flex max-w-5xl items-center justify-center md:my-24">
        <div className="flex max-w-[800px] flex-col items-center justify-center gap-4">
          <div className="flex flex-col items-center justify-center gap-2 md:flex-row">
            <Badge>{badgeText}</Badge>
            <span className="text-center">{badgeDescription}</span>
          </div>

          <div className="space-y-4 md:space-y-6">
            <h1 className="text-center text-5xl font-semibold md:text-7xl">
              {headline}
            </h1>
            <p className="text-muted-foreground p-4 text-center md:text-lg">
              {subheadline}
            </p>

            <div className="flex items-center justify-center px-4">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="flex w-full justify-center"
                >
                  <InputWithButton
                    name="email"
                    submitText={ctaSubmitText}
                    placeholder={ctaPlaceholder}
                  />
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel */}
      {images && images.length > 0 ? (
        <Carousel
          opts={{
            align: 'start',
            loop: infiniteScroll,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {images.map((item, index) => {
              const imageSrc =
                item.type === 'url' ? item.url : item.image || item.url

              if (!imageSrc) {
                return null
              }

              // Use index-based randomization for stable rendering (prevents hydration mismatches)
              // Using larger radii to match the "organic" look of the reference image
              const borderRadii = [
                '2rem 2rem 2rem 2rem', // soft square
                '3rem 3rem 1rem 3rem', // organic 1
                '2rem 4rem 2rem 2rem', // organic 2
                '1rem 1rem 3rem 1rem', // organic 3
                '4rem 2rem 3rem 2rem', // organic 4
                '9999px', // full pill/oval (closest to "circle" for non-square)
              ]
              const borderRadius = borderRadii[index % borderRadii.length]

              return (
                <CarouselItem
                  key={index}
                  className="basis-3/4 pl-4 sm:basis-1/2 md:basis-1/3"
                >
                  <div
                    className="h-[300px] overflow-hidden border-none shadow-none md:h-[400px]"
                    style={{ borderRadius }}
                  >
                    <img
                      src={imageSrc}
                      alt={item.altText || `Slide ${index}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </CarouselItem>
              )
            })}
          </CarouselContent>
          {/* Only show navigation if needed, or maybe hide it for a cleaner look like the reference */}
          <div className="hidden">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>
      ) : (
        <div className="flex h-[400px] w-full items-center justify-center rounded-md border-2 border-dashed bg-gray-50 text-gray-400">
          No images added to carousel. Please add items in the input.
        </div>
      )}
    </div>
  )
}

export default HeroSection
