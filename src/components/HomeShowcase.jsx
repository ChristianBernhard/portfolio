'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import teamPortraitImage from '@/images/photos/ainleuchtend-ai-optimization-lecture.jpg'
import awardImage from '@/images/photos/best-of-technology-award-2026.jpeg'
import conversationPortraitImage from '@/images/photos/beck-akademie-panel-discussion.jpeg'
import eventPortraitImage from '@/images/photos/cancom-sales-conference-keynote-portrait.jpg'
import workshopPortraitImage from '@/images/photos/christian-wulff-ai-workshop-selfie.jpg'
import asysAwardImage from '@/images/photos/asys-best-of-technology-2026.jpeg'
import tumKeynoteTokensImage from '@/images/photos/tum-ai-strategy-tokens.jpg'
import tumKeynoteStrategyStageImage from '@/images/photos/tum-ai-strategy-strategy-stage.jpg'
import cancomLiveAudienceImage from '@/images/photos/cancom-live-audience.jpg'
import cancomLiveStrategyStageImage from '@/images/photos/cancom-live-strategy-stage.jpg'
import salesConferenceAgiImage from '@/images/photos/cancom-sales-conference-agi.jpg'
import salesConferenceMoravecImage from '@/images/photos/cancom-sales-conference-moravec.jpg'
import physicalAiStageImage from '@/images/photos/physical-ai-stage.jpg'
import tumKeynoteImage from '@/images/speaking/thumbnails/tum-ai-strategy-keynote.jpg'

function PlayIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5.25 3.5 12 8l-6.75 4.5V3.5Z" />
    </svg>
  )
}

function ChevronLeftIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M10 12 6 8l4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronRightIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const moments = [
  {
    image: conversationPortraitImage,
    alt: '',
    shape: 'portrait',
    position: 'object-[95%_center]',
  },
  {
    image: tumKeynoteTokensImage,
    alt: 'Christian explaining tokens at the TUM AI Strategy Conference',
    shape: 'landscape',
    position: 'object-center',
  },
  {
    image: workshopPortraitImage,
    alt: '',
    shape: 'portrait',
    position: 'object-[20%_center]',
  },
  {
    image: cancomLiveStrategyStageImage,
    alt: 'Christian speaking on the strategy stage at CANCOM Live',
    shape: 'landscape',
    position: 'object-center',
  },
  {
    image: awardImage,
    alt: 'Best of Technology Award 2026 ceremony',
    shape: 'portrait',
    position: 'object-center',
  },
  {
    image: salesConferenceAgiImage,
    alt: 'Christian speaking about AGI on the CANCOM Sales Conference main stage',
    shape: 'landscape',
    position: 'object-center',
  },
  {
    image: teamPortraitImage,
    alt: '',
    shape: 'portrait',
    position: 'object-[10%_center]',
  },
  {
    image: physicalAiStageImage,
    alt: 'Physical AI breakout session with CANCOM and NVIDIA',
    shape: 'landscape',
    position: 'object-center',
  },
  {
    image: eventPortraitImage,
    alt: '',
    shape: 'portrait',
    position: 'object-center',
  },
  {
    image: tumKeynoteStrategyStageImage,
    alt: 'Christian presenting AI strategy at the TUM conference',
    shape: 'landscape',
    position: 'object-center',
  },
  {
    image: cancomLiveAudienceImage,
    alt: 'Christian presenting the AI 2026 keynote to the CANCOM Live audience',
    shape: 'landscape',
    position: 'object-center',
  },
  {
    image: salesConferenceMoravecImage,
    alt: 'Christian explaining Moravec’s paradox at the CANCOM Sales Conference',
    shape: 'landscape',
    position: 'object-center',
  },
]

function MomentsRail() {
  const railRef = useRef(null)
  const pauseUntilRef = useRef(0)
  const isInteractingRef = useRef(false)

  useEffect(() => {
    const rail = railRef.current
    if (
      !rail ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }

    let previousTime = performance.now()
    let autoScrollPosition = 0
    let intervalId

    const loopMarkers = () => rail.querySelectorAll('[data-moments-loop-start]')

    const keepInMiddleCopy = () => {
      const markers = loopMarkers()
      if (markers.length < 3) return

      const firstStart = markers[0].offsetLeft
      const middleStart = markers[1].offsetLeft
      const finalStart = markers[2].offsetLeft
      const loopWidth = finalStart - middleStart

      if (rail.scrollLeft >= finalStart) {
        rail.scrollLeft -= loopWidth
      } else if (rail.scrollLeft < firstStart) {
        rail.scrollLeft += loopWidth
      }

      autoScrollPosition = rail.scrollLeft
    }

    const animate = () => {
      const time = performance.now()
      const elapsed = Math.min(time - previousTime, 1000)
      previousTime = time
      keepInMiddleCopy()

      if (time >= pauseUntilRef.current && !isInteractingRef.current) {
        autoScrollPosition += elapsed * 0.018
        rail.scrollLeft = autoScrollPosition
      } else {
        autoScrollPosition = rail.scrollLeft
      }
    }

    const start = window.requestAnimationFrame(() => {
      const markers = loopMarkers()
      if (markers.length >= 3) {
        rail.scrollLeft = markers[1].offsetLeft
        autoScrollPosition = rail.scrollLeft
      }
      previousTime = performance.now()
      intervalId = window.setInterval(animate, 32)
    })

    return () => {
      window.cancelAnimationFrame(start)
      window.clearInterval(intervalId)
    }
  }, [])

  const pauseAutoScroll = (delay = 650) => {
    pauseUntilRef.current = performance.now() + delay
  }

  const startInteraction = () => {
    isInteractingRef.current = true
  }

  const endInteraction = () => {
    isInteractingRef.current = false
    pauseAutoScroll()
  }

  const move = (direction) => {
    const rail = railRef.current
    if (!rail) return
    pauseAutoScroll(900)
    rail.scrollBy({
      left: direction * rail.clientWidth * 0.78,
      behavior: 'smooth',
    })
  }

  return (
    <section aria-labelledby="moments-heading">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            Selected moments
          </p>
          <h2
            id="moments-heading"
            className="mt-2 font-display text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-stone-100"
          >
            Building, explaining, bringing people along.
          </h2>
        </div>
        <div className="hidden flex-none items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Show earlier photos"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 transition hover:border-stone-300 hover:text-stone-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-stone-100"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Show more photos"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 transition hover:border-stone-300 hover:text-stone-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-stone-100"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        onWheel={() => pauseAutoScroll(500)}
        onPointerDown={startInteraction}
        onPointerUp={endInteraction}
        onPointerCancel={endInteraction}
        onPointerLeave={endInteraction}
        className="-mx-4 mt-6 flex gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:-mx-6 sm:gap-5 sm:px-6 lg:-mx-8 lg:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {[0, 1, 2].flatMap((copyIndex) =>
          moments.map((moment, momentIndex) => (
            <div
              key={`${copyIndex}-${moment.image.src}-${momentIndex}`}
              data-moments-loop-start={momentIndex === 0 ? 'true' : undefined}
              aria-hidden={copyIndex !== 1}
              className={clsx(
                'relative flex-none overflow-hidden rounded-2xl bg-stone-100 ring-1 ring-stone-200/70 dark:bg-zinc-800 dark:ring-white/10',
                moment.shape === 'portrait'
                  ? 'aspect-[9/10] w-[64vw] max-w-[17rem]'
                  : 'aspect-[4/3] w-[82vw] max-w-[24rem]',
              )}
            >
              <Image
                src={moment.image}
                alt={copyIndex === 1 ? moment.alt : ''}
                fill
                sizes={
                  moment.shape === 'portrait'
                    ? '(min-width: 640px) 272px, 64vw'
                    : '(min-width: 640px) 384px, 82vw'
                }
                className={clsx('object-cover', moment.position)}
              />
            </div>
          )),
        )}
      </div>
    </section>
  )
}

function FeaturedKeynote() {
  return (
    <section
      aria-labelledby="featured-heading"
      className="mt-14 overflow-hidden rounded-[2rem] bg-white p-3 text-stone-900 shadow-sm ring-1 ring-zinc-900/10 sm:mt-16 sm:p-5 dark:bg-zinc-900 dark:text-white dark:ring-white/10"
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(18rem,0.8fr)]">
        <Link
          href="https://www.youtube.com/watch?v=Xw2am7PWjnQ"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Watch Where AI Meets the German Mittelstand on YouTube"
          className="group relative aspect-video overflow-hidden rounded-[1.35rem] bg-zinc-900"
        >
          <Image
            src={tumKeynoteImage}
            alt="Where AI Meets the German Mittelstand keynote at TUM"
            fill
            priority
            sizes="(min-width: 1024px) 720px, 100vw"
            className="object-cover transition duration-700 group-hover:scale-[1.015]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
          />
          <span className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-stone-950 shadow-xl transition duration-300 group-hover:scale-105 sm:bottom-5 sm:left-5 sm:h-14 sm:w-14">
            <PlayIcon className="h-6 w-6" />
          </span>
        </Link>

        <div className="flex flex-col px-3 pb-3 pt-4 sm:px-4 lg:py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-white/55">
            Featured keynote · TUM
          </p>
          <h2
            id="featured-heading"
            className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-stone-900 dark:text-white"
          >
            Where AI Meets the German Mittelstand
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-white/65">
            A keynote on use cases, value and infrastructure — and what it takes
            to move AI from ambition into operational reality.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
            <Link
              href="https://www.youtube.com/watch?v=Xw2am7PWjnQ"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-stone-400 pb-0.5 text-stone-900 transition hover:border-stone-900 dark:border-white/40 dark:text-white dark:hover:border-white"
            >
              Watch on YouTube
            </Link>
            <Link
              href="/about?role=cancom&chapter=keynotes"
              className="border-b border-stone-200 pb-0.5 text-zinc-500 transition hover:border-stone-500 hover:text-stone-900 dark:border-white/25 dark:text-white/70 dark:hover:border-white/70 dark:hover:text-white"
            >
              Explore keynotes
            </Link>
          </div>

          <Link
            href="/about?role=cancom&chapter=asys"
            className="group mt-auto flex items-center gap-3 border-t border-stone-200/80 pt-5 lg:mt-8 dark:border-white/10"
          >
            <span className="relative aspect-[4/3] w-20 flex-none overflow-hidden rounded-lg bg-stone-100 dark:bg-white/5">
              <Image
                src={asysAwardImage}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-white/45">
                Awarded customer AI
              </span>
              <span className="mt-1 block text-sm font-semibold text-stone-900 transition group-hover:text-zinc-600 dark:text-white dark:group-hover:text-white/75">
                ASYS Vision Extractor
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export function HomeShowcase() {
  return (
    <Container className="mt-16 sm:mt-20">
      <MomentsRail />
      <FeaturedKeynote />
    </Container>
  )
}
