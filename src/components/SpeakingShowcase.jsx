'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import aiForSeniorsImage from '@/images/speaking/gallery/ai-for-seniors.jpg'
import classroomImage from '@/images/speaking/gallery/ai-in-classrooms.jpg'
import aiIntuitionImage from '@/images/speaking/gallery/ai-intuition-evening-lecture.jpg'
import beckAkademieImage from '@/images/photos/beck-akademie-panel-discussion.jpeg'
import christianWulffPhotoImage from '@/images/speaking/gallery/christian-wulff-ai-workshop-photo.jpg'
import hpMedicalImage from '@/images/speaking/gallery/hp-medical-ai-workshop.jpg'
import cancomLiveImage from '@/images/speaking/thumbnails/cancom-live-ai-2026.jpg'
import salesConferenceImage from '@/images/speaking/thumbnails/cancom-sales-conference-ai-iot.jpg'
import christianWulffThumbnailImage from '@/images/speaking/thumbnails/christian-wulff-ai-workshop.jpg'
import physicalAiImage from '@/images/speaking/thumbnails/physical-ai-bits-to-bots.jpg'
import tumKeynoteImage from '@/images/speaking/thumbnails/tum-ai-strategy-keynote.jpg'

const stageTalks = [
  {
    id: 'physical-ai',
    kind: 'Breakout · CANCOM × NVIDIA',
    title: 'From Bits to Bots',
    meta: 'Berlin · March 2026',
    image: physicalAiImage,
    imageAlt: 'From Bits to Bots Physical AI session with NVIDIA',
    primaryHref: '/about?role=cancom&chapter=keynotes',
    primaryLabel: 'Explore the keynote chapter',
  },
  {
    id: 'wulff',
    kind: 'Executive workshop · AInleuchtend',
    title: 'Generative AI with Christian Wulff',
    meta: 'Two-day private session · 2024',
    image: christianWulffThumbnailImage,
    imageAlt:
      'Christian Nicolussi after a generative AI workshop with Christian Wulff',
    primaryHref: '/speaking/01-12-2024-wulff',
    primaryLabel: 'View the session',
  },
  {
    id: 'cancom-live',
    kind: 'Opening keynote · CANCOM Live',
    title: 'From prompts to a productive organisation',
    meta: 'Five-city roadshow · 2026',
    image: cancomLiveImage,
    imageAlt: 'AI 2026 opening keynote at CANCOM Live',
    primaryHref: '/about?role=cancom&chapter=keynotes',
    primaryLabel: 'Explore the keynote chapter',
  },
  {
    id: 'sales-conference',
    kind: 'Main-stage keynote · CANCOM',
    title: 'AI & IoT: from use case to production',
    meta: 'Berlin · March 2026',
    image: salesConferenceImage,
    imageAlt: 'AI and IoT keynote at the CANCOM Sales Conference',
    primaryHref: '/about?role=cancom&chapter=keynotes',
    primaryLabel: 'Explore the keynote chapter',
  },
  {
    id: 'tum',
    kind: 'Keynote · TUM AI@Strategy',
    title: 'Where AI Meets the German Mittelstand',
    meta: 'Munich · October 2026',
    image: tumKeynoteImage,
    imageAlt:
      'Where AI Meets the German Mittelstand keynote at TUM AI Strategy',
    primaryHref: 'https://www.youtube.com/watch?v=Xw2am7PWjnQ',
    primaryLabel: 'Watch the keynote',
  },
]

const learningMoments = [
  {
    id: 'seniors',
    image: aiForSeniorsImage,
    eyebrow: 'Senior education · Bibliothek Krailling',
    title: 'An introduction to AI for seniors',
    alt: 'AI course for seniors at Bibliothek Krailling',
    shape: 'wide',
  },
  {
    id: 'intuition',
    image: aiIntuitionImage,
    eyebrow: 'Evening lecture · adult education',
    title: '“Puppy or muffin?” — building AI intuition',
    alt: 'AI intuition evening lecture using a puppy or muffin example',
    shape: 'wide',
  },
  {
    id: 'beck',
    image: beckAkademieImage,
    eyebrow: 'Beck Akademie · professional education',
    title: 'AI in legal support work',
    alt: 'Panel discussion at a Beck Akademie professional education event',
    shape: 'tall',
    position: 'object-[95%_center]',
  },
  {
    id: 'classrooms',
    image: classroomImage,
    eyebrow: 'Munich schools · teacher education',
    title: 'AI in the classroom',
    alt: 'Explaining AI in a Munich classroom',
    shape: 'wide',
  },
  {
    id: 'wulff',
    image: christianWulffPhotoImage,
    eyebrow: 'Executive workshop · private setting',
    title: 'Generative AI with Christian Wulff',
    alt: 'Generative AI workshop with Christian Wulff',
    shape: 'wide',
  },
  {
    id: 'medical',
    image: hpMedicalImage,
    eyebrow: 'Corporate workshop · medical technology',
    title: 'Generative AI for an industry team',
    alt: 'Generative AI workshop at HP medical technology',
    shape: 'wide',
  },
]

function PlayIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="m9 7 8 5-8 5V7Z" />
    </svg>
  )
}

function ChevronLeftIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="m12.25 4.5-5.5 5.5 5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronRightIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="m7.75 4.5 5.5 5.5-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function StageBrowser() {
  const [activeIndex, setActiveIndex] = useState(0)
  const pointerStartRef = useRef(null)
  const wasSwipedRef = useRef(false)
  const activeTalk = stageTalks[activeIndex]
  const previousTalk =
    stageTalks[(activeIndex - 1 + stageTalks.length) % stageTalks.length]
  const nextTalk = stageTalks[(activeIndex + 1) % stageTalks.length]
  const isVideo = activeTalk.primaryHref.includes('youtube.com')

  const selectTalk = (index) => {
    const nextIndex = (index + stageTalks.length) % stageTalks.length
    setActiveIndex(nextIndex)
  }

  const handlePointerDown = (event) => {
    const startedOnPoster = event.target.closest('[data-stage-swipe-surface]')
    pointerStartRef.current = startedOnPoster ? event.clientX : null
    wasSwipedRef.current = false
  }

  const handlePointerUp = (event) => {
    if (pointerStartRef.current === null) return
    const distance = event.clientX - pointerStartRef.current
    pointerStartRef.current = null
    if (window.getSelection()?.toString()) return
    if (Math.abs(distance) < 45) return
    wasSwipedRef.current = true
    selectTalk(activeIndex + (distance > 0 ? -1 : 1))
  }

  return (
    <section className="mt-12 sm:mt-14" aria-labelledby="stages-heading">
      <Container>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-500">
          Selected stages
        </p>
        <h2
          id="stages-heading"
          className="mt-2 font-display text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl dark:text-stone-100"
        >
          Flagship keynotes and executive rooms.
        </h2>
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStartRef.current = null
          }}
          className="relative left-1/2 mt-6 w-[min(calc(100vw-2rem),80rem)] -translate-x-1/2 touch-pan-y overflow-hidden pb-16 pt-2 sm:w-[min(calc(100vw-4rem),80rem)] sm:pb-20 sm:pt-3"
        >
          <div className="relative mx-auto aspect-[16/9] w-[min(84vw,46rem)] sm:w-[min(82vw,46rem)]">
            <button
              type="button"
              onClick={() => selectTalk(activeIndex - 1)}
              className="group absolute left-0 top-1/2 z-0 aspect-video w-[92%] -translate-x-[17%] -translate-y-1/2 scale-[0.96] overflow-hidden rounded-[1.4rem] bg-stone-100 opacity-[0.68] shadow-[0_18px_50px_-36px_rgba(24,24,27,0.5)] ring-1 ring-zinc-900/10 transition duration-500 hover:opacity-85 focus-visible:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 sm:-translate-x-[35%] dark:bg-zinc-900 dark:opacity-[0.62] dark:ring-white/15 dark:hover:opacity-80"
            >
              <Image
                src={previousTalk.image}
                alt=""
                fill
                sizes="34vw"
                className="object-cover transition duration-700 group-hover:scale-[1.02]"
              />
              <span className="absolute inset-0 bg-black/[0.04] dark:bg-black/10" />
              <span className="sr-only">Show {previousTalk.title}</span>
            </button>

            <div className="absolute inset-0 z-10">
              <Link
                href={activeTalk.primaryHref}
                target={
                  activeTalk.primaryHref.startsWith('http')
                    ? '_blank'
                    : undefined
                }
                rel={
                  activeTalk.primaryHref.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
                onClick={(event) => {
                  if (wasSwipedRef.current) event.preventDefault()
                }}
                data-stage-swipe-surface
                aria-label={activeTalk.primaryLabel}
                className="group relative block h-full overflow-hidden rounded-[1.4rem] bg-stone-100 shadow-[0_22px_60px_-34px_rgba(24,24,27,0.45)] ring-1 ring-zinc-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 dark:bg-zinc-900 dark:shadow-black/45 dark:ring-white/15 dark:focus-visible:ring-stone-500"
              >
                <Image
                  src={activeTalk.image}
                  alt={activeTalk.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 896px, 84vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.012]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-black/5" />
                {isVideo && (
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/20 text-white shadow-xl backdrop-blur-md transition group-hover:scale-105 sm:h-16 sm:w-16">
                    <PlayIcon className="h-7 w-7 sm:h-8 sm:w-8" />
                  </span>
                )}
              </Link>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-[calc(100%+0.45rem)] hidden h-full w-full overflow-hidden rounded-[1.4rem] opacity-[0.14] blur-[0.75px] sm:block dark:opacity-[0.18]"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent 24%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent 24%)',
                }}
              >
                <Image
                  src={activeTalk.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 800px, 86vw"
                  className="scale-y-[-1] object-cover"
                />
              </div>
              <h3 className="sr-only">{activeTalk.title}</h3>
            </div>

            <button
              type="button"
              onClick={() => selectTalk(activeIndex + 1)}
              className="group absolute right-0 top-1/2 z-0 aspect-video w-[92%] -translate-y-1/2 translate-x-[17%] scale-[0.96] overflow-hidden rounded-[1.4rem] bg-stone-100 opacity-[0.68] shadow-[0_18px_50px_-36px_rgba(24,24,27,0.5)] ring-1 ring-zinc-900/10 transition duration-500 hover:opacity-85 focus-visible:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 sm:translate-x-[35%] dark:bg-zinc-900 dark:opacity-[0.62] dark:ring-white/15 dark:hover:opacity-80"
            >
              <Image
                src={nextTalk.image}
                alt=""
                fill
                sizes="34vw"
                className="object-cover transition duration-700 group-hover:scale-[1.02]"
              />
              <span className="absolute inset-0 bg-black/[0.04] dark:bg-black/10" />
              <span className="sr-only">Show {nextTalk.title}</span>
            </button>

            <button
              type="button"
              onClick={() => selectTalk(activeIndex - 1)}
              aria-label={`Show previous keynote: ${previousTalk.title}`}
              className="absolute left-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] transition hover:bg-black/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:left-3"
            >
              <ChevronLeftIcon className="h-7 w-7" />
            </button>
            <button
              type="button"
              onClick={() => selectTalk(activeIndex + 1)}
              aria-label={`Show next keynote: ${nextTalk.title}`}
              className="absolute right-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] transition hover:bg-black/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:right-3"
            >
              <ChevronRightIcon className="h-7 w-7" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}

function LearningGallery() {
  const railRef = useRef(null)
  const [selectedMoment, setSelectedMoment] = useState(null)

  useEffect(() => {
    if (!selectedMoment) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedMoment(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedMoment])

  const move = (direction) => {
    railRef.current?.scrollBy({
      left: direction * Math.min(railRef.current.clientWidth * 0.78, 760),
      behavior: 'smooth',
    })
  }

  return (
    <>
      <p className="mt-12 text-sm font-medium text-zinc-500 dark:text-zinc-500">
        A few rooms along the way
      </p>

      <div className="relative mt-5 overflow-hidden rounded-[1.75rem] bg-stone-100/55 py-4 ring-1 ring-zinc-900/[0.06] dark:bg-white/[0.025] dark:ring-white/[0.08]">
        <div
          ref={railRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-10 pb-3 pt-1 [scrollbar-width:none] sm:px-16 [&::-webkit-scrollbar]:hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 3rem, black calc(100% - 3rem), transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 3rem, black calc(100% - 3rem), transparent)',
          }}
        >
          {learningMoments.map((moment) => (
            <button
              key={moment.id}
              type="button"
              onClick={() => setSelectedMoment(moment)}
              className={clsx(
                'group flex-none snap-start text-left outline-none focus-visible:ring-2 focus-visible:ring-stone-400',
                moment.shape === 'tall'
                  ? 'w-[68vw] max-w-[17rem]'
                  : 'w-[84vw] max-w-[27rem]',
              )}
            >
              <span
                className={clsx(
                  'relative block overflow-hidden rounded-xl bg-stone-100 ring-1 ring-zinc-900/5 dark:bg-zinc-800 dark:ring-white/10',
                  moment.shape === 'tall' ? 'aspect-[4/5]' : 'aspect-[4/3]',
                )}
              >
                <Image
                  src={moment.image}
                  alt={moment.alt}
                  fill
                  sizes={moment.shape === 'tall' ? '272px' : '432px'}
                  className={clsx(
                    'object-cover transition duration-700 group-hover:scale-[1.025]',
                    moment.position,
                  )}
                />
              </span>
              <span className="mt-3 block text-xs text-zinc-500 dark:text-zinc-500">
                {moment.eyebrow}
              </span>
              <span className="mt-1 block text-base font-semibold text-stone-900 dark:text-stone-100">
                {moment.title}
              </span>
            </button>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-1 top-4 z-10 flex h-[calc(100%-5rem)] items-center justify-between sm:inset-x-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Show earlier photos"
            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full text-stone-700/80 drop-shadow-[0_1px_3px_rgba(255,255,255,0.8)] transition hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 dark:text-white/90 dark:drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] dark:hover:text-white dark:focus-visible:ring-white"
          >
            <ChevronLeftIcon className="h-7 w-7" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Show more photos"
            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full text-stone-700/80 drop-shadow-[0_1px_3px_rgba(255,255,255,0.8)] transition hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 dark:text-white/90 dark:drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] dark:hover:text-white dark:focus-visible:ring-white"
          >
            <ChevronRightIcon className="h-7 w-7" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedMoment && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedMoment.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMoment(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-5xl"
            >
              <div className="relative aspect-[4/3] max-h-[75vh] overflow-hidden rounded-2xl bg-stone-950 ring-1 ring-white/15">
                <Image
                  src={selectedMoment.image}
                  alt={selectedMoment.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-6 text-white">
                <div>
                  <p className="text-xs text-white/45">
                    {selectedMoment.eyebrow}
                  </p>
                  <p className="mt-1 font-display text-2xl">
                    {selectedMoment.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMoment(null)}
                  className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/70 transition hover:border-white/40 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function AInleuchtendStory({ events }) {
  return (
    <section
      id="ainleuchtend"
      aria-labelledby="ainleuchtend-heading"
      className="mt-10 border-t border-stone-200/80 pt-10 sm:mt-12 sm:pt-12 dark:border-white/10"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-500">
        Via my company AInleuchtend · since 2023
      </p>
      <h2
        id="ainleuchtend-heading"
        className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-tight text-stone-900 sm:text-5xl lg:whitespace-nowrap dark:text-stone-100"
      >
        Taking AI out of the lab —{' '}
        <em className="font-normal text-zinc-500">into every room.</em>
      </h2>
      <p className="mt-4 max-w-4xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
        AI may be the most consequential technology shift of our time. I wanted
        its opportunities and consequences to be understandable beyond technical
        teams, so I founded AInleuchtend and have since given 100+ talks and
        workshops — from civic education in schools, libraries and senior
        communities to companies and executive rooms. Different audiences, same
        purpose: enable people to form their own view of AI.
      </p>

      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-stone-200/80 bg-stone-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:border-white/10 dark:bg-white/[0.025]">
        <div>
          <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
            AInleuchtend
          </p>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            Keynotes and executive sessions for organisations navigating the
            next decisions in AI.
          </p>
        </div>
        <Link
          href="https://www.ainleuchtend.de"
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit shrink-0 border-b border-stone-300 pb-0.5 text-sm font-semibold text-stone-700 transition hover:border-stone-700 hover:text-stone-900 dark:border-zinc-700 dark:text-stone-300 dark:hover:border-stone-300 dark:hover:text-stone-100"
        >
          Explore AInleuchtend
        </Link>
      </div>

      <LearningGallery />

      <details className="group mt-5">
        <summary className="cursor-pointer list-none py-1 text-left text-sm leading-6 [&::-webkit-details-marker]:hidden">
          <span className="border-b border-stone-300 pb-0.5 font-medium text-stone-800 transition group-open:border-stone-700 dark:border-zinc-700 dark:text-stone-300 dark:group-open:border-stone-400">
            Browse the documented speaking archive:
          </span>{' '}
          <span className="text-zinc-500 dark:text-zinc-500">
            {events.length} listed appearances through February 2025 — the
            record stops long before the speaking did.
          </span>
        </summary>
        <div className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Link
              key={event.slug}
              href={`/speaking/${event.slug}`}
              className="border-b border-stone-200/80 py-3 transition hover:border-stone-400 dark:border-white/10 dark:hover:border-white/25"
            >
              <p className="text-xs text-zinc-500 dark:text-zinc-500">
                {event.dateLabel} · {event.location}
              </p>
              <p className="mt-1 text-sm font-medium leading-6 text-stone-800 dark:text-stone-300">
                {event.title}
              </p>
            </Link>
          ))}
        </div>
      </details>
    </section>
  )
}

export function SpeakingShowcase({ events }) {
  return (
    <main className="-mb-16 mt-16 sm:-mb-20 sm:mt-24">
      <Container>
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-500">
            Speaking
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-tight text-stone-900 sm:text-5xl lg:whitespace-nowrap lg:text-[3.5rem] dark:text-stone-100">
            From evening classes{' '}
            <span className="text-zinc-500">to main stages.</span>
          </h1>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Through AInleuchtend and my work in industry, I have spent years
            making AI understandable — for citizens, executives, technical teams
            and conference audiences.
          </p>
        </header>
      </Container>

      <StageBrowser />

      <Container>
        <AInleuchtendStory events={events} />
      </Container>
    </main>
  )
}
