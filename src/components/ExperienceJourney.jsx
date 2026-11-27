'use client'

import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'

import { experience } from '@/lib/experience'

const careerRoleOrder = [
  'cancom',
  'aqarios',
  'ainleuchtend',
  'bmw',
  'adesso',
  't4g',
]

const careerRoles = [...experience].sort((a, b) => {
  const aIndex = careerRoleOrder.indexOf(a.id)
  const bIndex = careerRoleOrder.indexOf(b.id)
  return (
    (aIndex === -1 ? careerRoleOrder.length : aIndex) -
    (bIndex === -1 ? careerRoleOrder.length : bIndex)
  )
})

function resolveExperienceSelection(roleId, chapterId) {
  const role = experience.find((entry) => entry.id === roleId) ?? experience[0]
  const tab =
    chapterId && role.tabs.some((entry) => entry.id === chapterId)
      ? chapterId
      : role.tabs[0].id
  return { roleId: role.id, chapterId: tab }
}

// Showcase screenshots in /public are already export-quality; serve them
// directly and preserve their native aspect ratio (no 16:9 crop + recompress).
const SHOWCASE_IMAGE_SIZES =
  '(min-width: 1280px) 900px, (min-width: 768px) 80vw, 100vw'

function showcaseAspectStyle(width, height) {
  if (width && height) return { aspectRatio: `${width} / ${height}` }
  return { aspectRatio: '16 / 9' }
}

function ArrowUpRightIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5.25 5.25h5.5v5.5M10.5 5.5 5.25 10.75"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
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

function ChapterNavButtons({ onPrev, onNext, prevLabel, nextLabel }) {
  return (
    <div className="flex flex-none items-center gap-1.5">
      <button
        type="button"
        onClick={onPrev}
        disabled={!onPrev}
        aria-label={
          prevLabel ? `Previous chapter: ${prevLabel}` : 'Previous chapter'
        }
        className={clsx(
          'inline-flex h-9 w-9 items-center justify-center rounded-full border transition',
          onPrev
            ? 'border-stone-200/90 bg-white text-stone-700 shadow-sm hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 dark:border-zinc-600/70 dark:bg-zinc-800/80 dark:text-stone-200 dark:hover:border-zinc-500 dark:hover:bg-zinc-800'
            : 'cursor-not-allowed border-stone-200/50 bg-stone-50/50 text-stone-300 dark:border-zinc-800/60 dark:bg-zinc-900/30 dark:text-zinc-600',
        )}
      >
        <ChevronLeftIcon className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!onNext}
        aria-label={nextLabel ? `Next chapter: ${nextLabel}` : 'Next chapter'}
        className={clsx(
          'inline-flex h-9 w-9 items-center justify-center rounded-full border transition',
          onNext
            ? 'border-stone-200/90 bg-white text-stone-700 shadow-sm hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 dark:border-zinc-600/70 dark:bg-zinc-800/80 dark:text-stone-200 dark:hover:border-zinc-500 dark:hover:bg-zinc-800'
            : 'cursor-not-allowed border-stone-200/50 bg-stone-50/50 text-stone-300 dark:border-zinc-800/60 dark:bg-zinc-900/30 dark:text-zinc-600',
        )}
      >
        <ChevronRightIcon
          className={clsx(
            'h-4 w-4',
            onNext &&
              'motion-safe:animate-cta-arrow-nudge motion-reduce:animate-none',
          )}
        />
      </button>
    </div>
  )
}

function PlayIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5.25 3.5 12 8l-6.75 4.5V3.5Z" />
    </svg>
  )
}

function MapPinIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 14s4.5-4.286 4.5-7.5a4.5 4.5 0 1 0-9 0C3.5 9.714 8 14 8 14Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle
        cx="8"
        cy="6.5"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  )
}

function CalendarIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <rect
        x="2.5"
        y="3.5"
        width="11"
        height="10"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M2.5 6.5h11M5.5 2.5v2M10.5 2.5v2"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CareerRail({ roles, activeId, onSelect }) {
  return (
    <nav aria-label="Career timeline" className="lg:sticky lg:top-28">
      <p className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 lg:block dark:text-zinc-400">
        Career
      </p>

      {/* Mobile: horizontal chip rail */}
      <ul
        role="list"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 pt-1 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
      >
        {roles.map((role) => {
          const isActive = role.id === activeId
          return (
            <li key={role.id} className="shrink-0">
              <button
                type="button"
                onClick={() => onSelect(role.id)}
                className={clsx(
                  'flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition',
                  isActive
                    ? 'border-stone-900/20 bg-white text-stone-900 shadow-sm dark:border-white/20 dark:bg-zinc-800 dark:text-stone-100'
                    : 'border-stone-200/80 bg-white/60 text-zinc-600 hover:border-stone-300 hover:text-stone-800 dark:border-zinc-700/60 dark:bg-zinc-900/40 dark:text-zinc-400 dark:hover:text-stone-200',
                )}
              >
                <span
                  className={clsx(
                    'flex h-5 w-5 items-center justify-center overflow-hidden rounded-full bg-white ring-1',
                    isActive
                      ? 'ring-stone-900/20 dark:ring-white/20'
                      : 'ring-zinc-900/5 dark:ring-white/10',
                  )}
                >
                  <Image
                    src={role.logo}
                    alt=""
                    className="h-4 w-4 rounded-full object-cover"
                    unoptimized
                  />
                </span>
                {role.company}
              </button>
            </li>
          )
        })}
      </ul>

      {/* Desktop: vertical timeline */}
      <ol role="list" className="mt-6 hidden lg:block">
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[15px] top-2 w-px bg-gradient-to-b from-stone-300/0 via-stone-300/80 to-stone-300/0 dark:via-zinc-700/80"
          />
          {roles.map((role) => {
            const isActive = role.id === activeId
            return (
              <li key={role.id} className="relative">
                <button
                  type="button"
                  onClick={() => onSelect(role.id)}
                  className={clsx(
                    'group flex w-full items-center gap-2.5 rounded-xl px-1.5 py-2 text-left transition',
                    isActive
                      ? 'bg-stone-100/80 dark:bg-zinc-800/60'
                      : 'hover:bg-stone-100/60 dark:hover:bg-zinc-800/40',
                  )}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span
                    className={clsx(
                      'relative z-10 flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white ring-1 transition',
                      isActive
                        ? 'shadow-sm ring-stone-900/20 dark:ring-white/25'
                        : 'ring-zinc-900/5 dark:bg-zinc-800 dark:ring-white/10',
                    )}
                  >
                    <Image
                      src={role.logo}
                      alt=""
                      className="h-6 w-6 rounded-full object-cover"
                      unoptimized
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={clsx(
                        'block truncate text-sm font-semibold transition',
                        isActive
                          ? 'text-stone-900 dark:text-stone-100'
                          : 'text-zinc-700 group-hover:text-stone-800 dark:text-zinc-300 dark:group-hover:text-stone-200',
                      )}
                    >
                      {role.company}
                    </span>
                    <span className="block truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                      {role.title}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </div>
      </ol>
    </nav>
  )
}

function BrowserPreview({
  url,
  href,
  title,
  subtitle,
  imageSrc,
  imageWidth,
  imageHeight,
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition hover:border-stone-300 hover:shadow-md dark:border-zinc-700/60 dark:bg-zinc-900/60 dark:hover:border-zinc-600"
    >
      <div className="flex items-center gap-2 border-b border-stone-200/80 bg-stone-50/80 px-4 py-2.5 dark:border-zinc-700/60 dark:bg-zinc-800/60">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </span>
        <span className="ml-3 truncate rounded-md bg-white px-3 py-1 text-xs text-zinc-500 ring-1 ring-zinc-900/5 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-white/10">
          {url}
        </span>
      </div>
      <div
        className="relative w-full overflow-hidden bg-stone-100 dark:bg-zinc-800/80"
        style={showcaseAspectStyle(imageWidth, imageHeight)}
      >
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            fill
            unoptimized
            sizes={SHOWCASE_IMAGE_SIZES}
            className="object-contain transition-transform duration-500 group-hover:scale-[1.01]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-stone-100 via-white to-stone-50 dark:from-zinc-800 dark:via-zinc-900 dark:to-zinc-800">
            <div className="px-8 text-center">
              <p className="font-display text-2xl font-medium tracking-tight text-stone-900 sm:text-3xl dark:text-stone-100">
                {title}
              </p>
              {subtitle && (
                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between border-t border-stone-200/80 px-4 py-3 dark:border-zinc-700/60">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-stone-900 dark:text-stone-100">
            {title}
          </p>
          {subtitle && (
            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
              {subtitle}
            </p>
          )}
        </div>
        <span className="ml-3 inline-flex flex-none items-center gap-1 rounded-full bg-stone-900/5 px-3 py-1 text-xs font-medium text-stone-700 transition group-hover:bg-stone-900 group-hover:text-white dark:bg-white/10 dark:text-stone-200 dark:group-hover:bg-white dark:group-hover:text-stone-900">
          Live
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  )
}

function ImageMedia({ src, width = 1600, height = 900, caption }) {
  return (
    <figure>
      <div
        className="relative w-full overflow-hidden rounded-2xl bg-stone-100 ring-1 ring-zinc-900/5 dark:bg-zinc-800 dark:ring-white/10"
        style={showcaseAspectStyle(width, height)}
      >
        <Image
          src={src}
          alt={caption || ''}
          fill
          unoptimized
          sizes={SHOWCASE_IMAGE_SIZES}
          className="object-contain"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

function VideoMedia({ src, title, poster }) {
  const isNative = src.endsWith('.mp4')

  if (isNative) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-2xl bg-stone-900 ring-1 ring-zinc-900/5 dark:ring-white/10">
        <video
          src={src}
          title={title}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full object-contain"
        />
      </div>
    )
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-stone-100 ring-1 ring-zinc-900/5 dark:bg-zinc-800 dark:ring-white/10">
      <iframe
        src={src}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  )
}

function VideoEmbed({ item }) {
  const isNative = item.provider === 'native' || item.src.endsWith('.mp4')

  if (isNative) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-2xl bg-stone-900 ring-1 ring-zinc-900/5 dark:ring-white/10">
        <video
          src={item.src}
          title={item.title}
          poster={item.poster}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full object-contain"
        />
      </div>
    )
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-stone-100 ring-1 ring-zinc-900/5 dark:bg-zinc-800 dark:ring-white/10">
      <iframe
        src={item.src}
        title={item.title}
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  )
}

function VideoGrid({ items, eyebrow, caption }) {
  if (!items?.length) return null
  return (
    <div>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-stone-700 dark:text-stone-300">
          {eyebrow}
        </p>
      )}
      <div className="space-y-8">
        {items.map((item) => (
          <div key={item.src}>
            {item.label && (
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-700 dark:text-stone-300">
                {item.label}
              </p>
            )}
            {item.title && (
              <p className="mb-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.title}
              </p>
            )}
            <VideoEmbed item={item} />
          </div>
        ))}
      </div>
      {caption && (
        <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
          {caption}
        </p>
      )}
    </div>
  )
}

function VideoSwitcher({ items, eyebrow }) {
  const [activeId, setActiveId] = useState(items?.[0]?.id)
  const activeItem = items?.find((item) => item.id === activeId) ?? items?.[0]

  if (!activeItem) return null

  return (
    <div>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-stone-700 dark:text-stone-300">
          {eyebrow}
        </p>
      )}
      <div
        role="group"
        aria-label="Choose a video"
        className={clsx(
          'mb-4 grid gap-1 rounded-xl bg-stone-100 p-1 dark:bg-zinc-800/80',
          items.length >= 3 ? 'grid-cols-3' : 'grid-cols-2',
        )}
      >
        {items.map((item) => {
          const isActive = item.id === activeItem.id

          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(item.id)}
              className={clsx(
                'rounded-lg px-3 py-2.5 text-xs font-semibold transition sm:text-sm',
                isActive
                  ? 'bg-white text-stone-900 shadow-sm ring-1 ring-zinc-900/5 dark:bg-zinc-700 dark:text-stone-100 dark:ring-white/10'
                  : 'text-zinc-600 hover:bg-white/60 hover:text-stone-900 dark:text-zinc-400 dark:hover:bg-zinc-700/60 dark:hover:text-stone-100',
              )}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
        >
          <VideoEmbed item={activeItem} />
        </motion.div>
      </AnimatePresence>
      {activeItem.description && (
        <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {activeItem.description}
        </p>
      )}
    </div>
  )
}

function VideoLibrary({ items, eyebrow, title, placeholderNote }) {
  const [activeId, setActiveId] = useState(items?.[0]?.id)
  const activeItem = items?.find((item) => item.id === activeId) ?? items?.[0]

  if (!activeItem) return null

  return (
    <section
      aria-label={title || 'Video library'}
      className="overflow-hidden rounded-[1.75rem] border border-stone-200/80 bg-stone-50/70 shadow-sm dark:border-zinc-700/60 dark:bg-zinc-900/45"
    >
      <header className="flex flex-col gap-3 border-b border-stone-200/80 px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-6 dark:border-zinc-700/60">
        <div>
          {eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
              {eyebrow}
            </p>
          )}
          {title && (
            <h5 className="mt-1.5 font-display text-xl font-medium tracking-tight text-stone-900 sm:text-2xl dark:text-stone-100">
              {title}
            </h5>
          )}
        </div>
        <span className="w-fit rounded-full border border-stone-200 bg-white px-3 py-1 text-[11px] font-semibold text-stone-600 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-stone-300">
          {items.length} videos
        </span>
      </header>

      <div className="grid gap-4 p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-5 lg:p-5">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="text-xl leading-none" aria-hidden="true">
                {activeItem.flag}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-stone-900 dark:text-stone-100">
                  {activeItem.label}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {activeItem.language}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {activeItem.placeholder && (
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-amber-800 dark:bg-amber-400/15 dark:text-amber-200">
                  Placeholder
                </span>
              )}
              <span className="rounded-full bg-stone-900 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white dark:bg-white dark:text-stone-900">
                {activeItem.status}
              </span>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <VideoEmbed item={activeItem} />
            </motion.div>
          </AnimatePresence>

          {activeItem.description && (
            <p className="px-1 pt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {activeItem.description}
            </p>
          )}
        </div>

        <div className="min-w-0 rounded-2xl border border-stone-200/80 bg-white/80 p-2.5 dark:border-zinc-700/60 dark:bg-zinc-800/50">
          <div className="flex items-center justify-between px-2 pb-2 pt-1">
            <p className="text-xs font-semibold text-stone-800 dark:text-stone-200">
              Video library
            </p>
            <span className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500">
              Select to play
            </span>
          </div>
          <div
            role="tablist"
            aria-label="Choose an ASYS success story"
            className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1"
          >
            {items.map((item, index) => {
              const isActive = item.id === activeItem.id

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={clsx(
                    'group flex min-w-0 items-center gap-3 rounded-xl border px-3 py-3 text-left transition',
                    isActive
                      ? 'border-stone-900 bg-stone-900 text-white shadow-sm dark:border-white dark:bg-white dark:text-stone-900'
                      : 'border-stone-200/80 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-stone-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800',
                  )}
                >
                  <span
                    className={clsx(
                      'flex h-8 w-8 flex-none items-center justify-center rounded-lg text-base ring-1',
                      isActive
                        ? 'bg-white/10 ring-white/15 dark:bg-stone-900/5 dark:ring-stone-900/10'
                        : 'bg-stone-50 ring-stone-200 dark:bg-zinc-800 dark:ring-zinc-700',
                    )}
                    aria-hidden="true"
                  >
                    {item.flag}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold">
                        {item.label}
                      </span>
                      <span
                        className={clsx(
                          'font-display text-[10px] tabular-nums',
                          isActive
                            ? 'text-white/55 dark:text-stone-900/45'
                            : 'text-zinc-400 dark:text-zinc-500',
                        )}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </span>
                    <span
                      className={clsx(
                        'mt-0.5 block truncate text-[10px]',
                        isActive
                          ? 'text-white/65 dark:text-stone-900/60'
                          : 'text-zinc-500 dark:text-zinc-400',
                      )}
                    >
                      {item.language} · {item.status}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {placeholderNote && (
        <p className="border-t border-stone-200/80 px-5 py-3 text-[11px] leading-relaxed text-zinc-500 sm:px-6 dark:border-zinc-700/60 dark:text-zinc-400">
          {placeholderNote}
        </p>
      )}
    </section>
  )
}

function StoryLibrary({
  featured,
  items = [],
  eyebrow,
  title,
  placeholderNote,
}) {
  const entries = featured ? [featured, ...items] : items
  const [activeId, setActiveId] = useState(entries[0]?.id)
  const activeItem = entries.find((item) => item.id === activeId) ?? entries[0]

  if (!activeItem) return null

  const isRecognition = activeItem.kind === 'recognition'

  return (
    <section
      aria-label={title || 'ASYS project story'}
      className="overflow-hidden rounded-[1.75rem] border border-stone-200/80 bg-white shadow-sm dark:border-zinc-700/60 dark:bg-zinc-900/55"
    >
      <header className="border-b border-stone-200/80 px-5 py-5 sm:px-6 dark:border-zinc-700/60">
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
            {eyebrow}
          </p>
        )}
        {title && (
          <h5 className="mt-1.5 font-display text-xl font-medium tracking-tight text-stone-900 sm:text-2xl dark:text-stone-100">
            {title}
          </h5>
        )}
      </header>

      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="min-w-0 p-3 sm:p-5 lg:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {isRecognition ? (
                <div>
                  <Link
                    href={activeItem.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open the official Best of Technology Award result"
                    className="group relative block aspect-video overflow-hidden rounded-2xl bg-stone-100 dark:bg-zinc-800"
                  >
                    <Image
                      src={activeItem.image}
                      alt={activeItem.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover object-center transition duration-700 group-hover:scale-[1.01]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-4 left-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white drop-shadow-sm">
                      Düsseldorf · 2026
                    </span>
                  </Link>

                  <div className="px-1 pt-5">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {activeItem.meta}
                    </p>
                    <h6 className="mt-1.5 font-display text-2xl font-medium tracking-tight text-stone-900 dark:text-stone-100">
                      {activeItem.title}
                    </h6>
                    <p className="mt-2 text-sm font-semibold text-stone-700 dark:text-stone-300">
                      {activeItem.distinction} · {activeItem.category}
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {activeItem.description}
                    </p>
                    <Link
                      href={activeItem.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex border-b border-stone-400 pb-0.5 text-sm font-semibold text-stone-900 transition hover:border-stone-900 dark:border-zinc-500 dark:text-stone-100 dark:hover:border-stone-100"
                    >
                      View official award result
                    </Link>
                  </div>
                </div>
              ) : (
                <div>
                  <VideoEmbed item={activeItem} />
                  <div className="px-1 pt-5">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {activeItem.meta}
                    </p>
                    <h6 className="mt-1.5 font-display text-2xl font-medium tracking-tight text-stone-900 dark:text-stone-100">
                      {activeItem.label}
                    </h6>
                    {activeItem.description && (
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {activeItem.description}
                      </p>
                    )}
                    {activeItem.placeholder && placeholderNote && (
                      <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {placeholderNote}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <aside className="border-t border-stone-200/80 px-3 py-4 lg:border-l lg:border-t-0 lg:px-4 lg:py-6 dark:border-zinc-700/60">
          <div className="px-2 pb-3">
            <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              Story library
            </p>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              Select a view
            </p>
          </div>
          <div
            role="tablist"
            aria-label="Choose an ASYS project story"
            className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1"
          >
            {entries.map((item) => {
              const isActive = item.id === activeItem.id
              const entryMeta =
                item.kind === 'recognition'
                  ? item.meta
                  : item.meta || item.language

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={clsx(
                    'flex min-w-0 items-center gap-3 rounded-xl px-3 py-3 text-left transition',
                    isActive
                      ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
                      : 'text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-zinc-800',
                  )}
                >
                  {item.kind === 'recognition' ? (
                    <span className="relative h-9 w-11 flex-none overflow-hidden rounded-lg bg-stone-100 dark:bg-zinc-800">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </span>
                  ) : (
                    <span
                      className={clsx(
                        'flex h-9 w-11 flex-none items-center justify-center rounded-lg text-lg',
                        isActive
                          ? 'bg-white/10 dark:bg-stone-900/5'
                          : 'bg-stone-100 dark:bg-zinc-800',
                      )}
                      aria-hidden="true"
                    >
                      {item.flag}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">
                      {item.label}
                    </span>
                    <span
                      className={clsx(
                        'mt-0.5 block truncate text-xs',
                        isActive
                          ? 'text-white/60 dark:text-stone-900/55'
                          : 'text-zinc-500 dark:text-zinc-400',
                      )}
                    >
                      {entryMeta}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </aside>
      </div>
    </section>
  )
}

function ProjectMediaLibrary({ featured, items = [], placeholderNote }) {
  const entries = featured ? [featured, ...items] : items
  const [activeId, setActiveId] = useState(entries[0]?.id)
  const [railAtEnd, setRailAtEnd] = useState(false)
  const railRef = useRef(null)
  const activeItem = entries.find((item) => item.id === activeId) ?? entries[0]

  if (!activeItem) return null

  const isRecognition = activeItem.kind === 'recognition'

  const updateRailPosition = () => {
    const rail = railRef.current
    if (!rail) return
    setRailAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8)
  }

  const moveRail = () => {
    const rail = railRef.current
    if (!rail) return
    rail.scrollBy({
      left: railAtEnd
        ? -rail.scrollWidth
        : Math.min(rail.clientWidth * 0.8, 280),
      behavior: 'smooth',
    })
  }

  const selectLatestFilm = () => {
    const latestFilm = items[0]
    if (!latestFilm) return
    setActiveId(latestFilm.id)
    railRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
  }

  return (
    <section
      aria-label="ASYS project media"
      className="overflow-hidden rounded-[1.75rem] border border-stone-200/80 bg-white shadow-sm dark:border-zinc-700/60 dark:bg-zinc-900/55"
    >
      <div className="border-b border-stone-200/80 px-3 py-4 sm:px-5 sm:py-5 dark:border-zinc-700/60">
        <div className="flex items-center justify-between px-2 pb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
            Project media
          </p>
          {entries.length > 3 && (
            <button
              type="button"
              onClick={moveRail}
              aria-label={
                railAtEnd
                  ? 'Show the primary project media'
                  : 'Show more project media'
              }
              className="group inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-500 shadow-sm transition hover:border-stone-300 hover:text-stone-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-stone-100"
            >
              {railAtEnd ? (
                <ChevronLeftIcon className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              ) : (
                <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              )}
            </button>
          )}
        </div>
        <div
          ref={railRef}
          role="tablist"
          aria-label="Choose an ASYS project view"
          onScroll={updateRailPosition}
          className="flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth px-2 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {entries.map((item) => {
            const isActive = item.id === activeItem.id
            const entryMeta =
              item.kind === 'recognition'
                ? item.meta
                : item.meta || item.language

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={clsx(
                  'flex min-w-[13.5rem] snap-start items-center gap-2.5 rounded-xl px-3 py-3 text-left transition sm:min-w-[15rem] lg:min-w-[calc((100%_-_1rem)/3)] lg:basis-[calc((100%_-_1rem)/3)]',
                  isActive
                    ? 'bg-stone-100 text-stone-900 ring-1 ring-stone-300 dark:bg-zinc-800 dark:text-stone-100 dark:ring-zinc-600'
                    : 'text-stone-700 hover:bg-stone-50 dark:text-stone-300 dark:hover:bg-zinc-800/60',
                )}
              >
                {item.kind === 'recognition' ? (
                  <span className="relative h-9 w-11 flex-none overflow-hidden rounded-lg bg-stone-100 dark:bg-zinc-800">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </span>
                ) : (
                  <span
                    className="relative flex h-9 w-11 flex-none items-center justify-center rounded-lg bg-stone-100 text-lg dark:bg-zinc-800"
                    aria-hidden="true"
                  >
                    {item.flag}
                    <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-stone-900 text-white dark:border-zinc-900 dark:bg-stone-100 dark:text-stone-900">
                      <PlayIcon className="h-2.5 w-2.5" />
                    </span>
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-zinc-500 dark:text-zinc-400">
                    {entryMeta}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="p-3 sm:p-5 lg:p-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            {isRecognition ? (
              <div>
                <Link
                  href={activeItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open the official Best of Technology Award result"
                  className="group relative block aspect-video overflow-hidden rounded-2xl bg-stone-100 dark:bg-zinc-800"
                >
                  <Image
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 900px, 100vw"
                    className="object-cover object-center transition duration-700 group-hover:scale-[1.01]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-4 left-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white drop-shadow-sm">
                    Düsseldorf · 2026
                  </span>
                </Link>

                <div className="max-w-3xl px-1 pt-5">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {activeItem.meta}
                  </p>
                  <h6 className="mt-1.5 font-display text-xl font-medium tracking-tight text-stone-900 sm:text-2xl dark:text-stone-100">
                    {activeItem.title}
                  </h6>
                  <p className="mt-2 text-sm font-semibold text-stone-700 dark:text-stone-300">
                    {activeItem.distinction} · {activeItem.category}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {activeItem.description}
                  </p>
                  <Link
                    href={activeItem.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex border-b border-stone-400 pb-0.5 text-sm font-semibold text-stone-900 transition hover:border-stone-900 dark:border-zinc-500 dark:text-stone-100 dark:hover:border-stone-100"
                  >
                    View official award result
                  </Link>
                  {items[0] && (
                    <button
                      type="button"
                      onClick={selectLatestFilm}
                      className="ml-4 inline-flex items-center gap-1.5 rounded-full border border-stone-200 px-3 py-1.5 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 dark:border-zinc-700 dark:text-stone-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-stone-100"
                    >
                      <PlayIcon className="h-3.5 w-3.5" />
                      Watch the latest film
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <VideoEmbed item={activeItem} />
                <div className="max-w-3xl px-1 pt-5">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {activeItem.meta}
                  </p>
                  <h6 className="mt-1.5 font-display text-xl font-medium tracking-tight text-stone-900 sm:text-2xl dark:text-stone-100">
                    {activeItem.label}
                  </h6>
                  {activeItem.description && (
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {activeItem.description}
                    </p>
                  )}
                  {activeItem.placeholder && placeholderNote && (
                    <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {placeholderNote}
                    </p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function KeynoteGallery({ items = [], eyebrow }) {
  const [activeId, setActiveId] = useState(items[0]?.id)
  const [railAtEnd, setRailAtEnd] = useState(false)
  const railRef = useRef(null)
  const activeItem = items.find((item) => item.id === activeId) ?? items[0]

  if (!activeItem) return null

  const updateRailPosition = () => {
    const rail = railRef.current
    if (!rail) return
    setRailAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8)
  }

  const moveRail = () => {
    const rail = railRef.current
    if (!rail) return
    rail.scrollBy({
      left: railAtEnd
        ? -rail.scrollWidth
        : Math.min(rail.clientWidth * 0.8, 280),
      behavior: 'smooth',
    })
  }

  const heroImage = (
    <>
      <Image
        src={activeItem.image}
        alt={activeItem.imageAlt}
        fill
        sizes="(min-width: 1024px) 900px, 100vw"
        className="object-cover transition duration-700 group-hover:scale-[1.01]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
      />
      {activeItem.href && (
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-sm font-semibold text-stone-900 shadow-lg backdrop-blur sm:bottom-5 sm:left-5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-stone-900 text-white">
            <PlayIcon className="h-3.5 w-3.5" />
          </span>
          {activeItem.linkLabel || 'Watch keynote'}
        </span>
      )}
    </>
  )

  return (
    <section
      aria-label="CANCOM keynote gallery"
      className="overflow-hidden rounded-[1.75rem] border border-stone-200/80 bg-white shadow-sm dark:border-zinc-700/60 dark:bg-zinc-900/55"
    >
      <div className="border-b border-stone-200/80 px-3 py-4 sm:px-5 sm:py-5 dark:border-zinc-700/60">
        <div className="flex items-center justify-between px-2 pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
              {eyebrow || 'Selected stages'}
            </p>
            <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
              Choose a stage to explore the story.
            </p>
          </div>
          {items.length > 3 && (
            <button
              type="button"
              onClick={moveRail}
              aria-label={
                railAtEnd ? 'Show earlier keynotes' : 'Show more keynotes'
              }
              className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-500 shadow-sm transition hover:border-stone-300 hover:text-stone-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-stone-100"
            >
              {railAtEnd ? (
                <ChevronLeftIcon className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              ) : (
                <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              )}
            </button>
          )}
        </div>
        <div
          ref={railRef}
          role="tablist"
          aria-label="Choose a keynote"
          onScroll={updateRailPosition}
          className="flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth px-2 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => {
            const isActive = item.id === activeItem.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={clsx(
                  'group flex min-w-[15rem] snap-start items-center gap-3 rounded-xl p-2.5 text-left transition lg:min-w-[calc((100%_-_1rem)/3)] lg:basis-[calc((100%_-_1rem)/3)]',
                  isActive
                    ? 'bg-stone-100 text-stone-900 ring-1 ring-stone-300 dark:bg-zinc-800 dark:text-stone-100 dark:ring-zinc-600'
                    : 'text-stone-700 hover:bg-stone-50 dark:text-stone-300 dark:hover:bg-zinc-800/60',
                )}
              >
                <span className="relative aspect-video w-16 flex-none overflow-hidden rounded-lg bg-stone-100 dark:bg-zinc-800">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-zinc-500 dark:text-zinc-400">
                    {item.meta}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="p-3 sm:p-5 lg:p-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.22 }}
          >
            {activeItem.href ? (
              <Link
                href={activeItem.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-video overflow-hidden rounded-2xl bg-stone-100 dark:bg-zinc-800"
              >
                {heroImage}
              </Link>
            ) : (
              <div className="group relative aspect-video overflow-hidden rounded-2xl bg-stone-100 dark:bg-zinc-800">
                {heroImage}
              </div>
            )}

            <div className="px-1 pt-5">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {activeItem.meta}
              </p>
              <h6 className="mt-1.5 max-w-3xl font-display text-xl font-medium tracking-tight text-stone-900 sm:text-2xl dark:text-stone-100">
                {activeItem.title}
              </h6>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {activeItem.description}
              </p>
            </div>

            {activeItem.photos?.length > 0 && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {activeItem.photos.map((photo) => (
                  <div
                    key={photo.image.src}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100 dark:bg-zinc-800"
                  >
                    <Image
                      src={photo.image}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 768px) 430px, 100vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function IframeMedia({ src, href, url, title }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm dark:border-zinc-700/60 dark:bg-zinc-900/60">
      <div className="flex items-center gap-2 border-b border-stone-200/80 bg-stone-50/80 px-4 py-2.5 dark:border-zinc-700/60 dark:bg-zinc-800/60">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </span>
        <span className="ml-3 truncate rounded-md bg-white px-3 py-1 text-xs text-zinc-500 ring-1 ring-zinc-900/5 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-white/10">
          {url || src}
        </span>
        {href && (
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1 rounded-md bg-stone-900/5 px-2.5 py-1 text-[11px] font-medium text-stone-700 transition hover:bg-stone-900 hover:text-white dark:bg-white/10 dark:text-stone-200 dark:hover:bg-white dark:hover:text-stone-900"
          >
            Open
            <ArrowUpRightIcon className="h-3 w-3" />
          </Link>
        )}
      </div>
      <div className="aspect-[16/10] w-full bg-stone-100 dark:bg-zinc-800/80">
        <iframe
          src={src}
          title={title}
          allow="microphone; camera; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          loading="lazy"
          className="h-full w-full border-0"
        />
      </div>
    </div>
  )
}

function ArticleGrid({ items, eyebrow, caption }) {
  if (!items?.length) return null
  return (
    <div>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-stone-700 dark:text-stone-300">
          {eyebrow}
        </p>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {items.map((item) => {
          const isExternal = item.href.startsWith('http')
          return (
            <Link
              key={item.href}
              href={item.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition hover:border-stone-300 hover:shadow-md dark:border-zinc-700/60 dark:bg-zinc-900/60 dark:hover:border-zinc-600"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-stone-100 dark:bg-zinc-800">
                <Image
                  src={item.image.src}
                  alt={item.title}
                  fill
                  quality={92}
                  sizes="(min-width: 1024px) 320px, 100vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/0 transition group-hover:bg-black/15"
                />
                <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-stone-900 shadow-md transition group-hover:scale-105">
                  <PlayIcon className="h-3.5 w-3.5 translate-x-[1px]" />
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 px-4 py-3.5">
                {item.label && (
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                    {item.label}
                  </span>
                )}
                <p className="text-sm font-semibold leading-snug text-stone-900 transition group-hover:text-stone-700 dark:text-stone-100 dark:group-hover:text-stone-200">
                  {item.title}
                </p>
              </div>
            </Link>
          )
        })}
      </div>
      {caption && (
        <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
          {caption}
        </p>
      )}
    </div>
  )
}

function PublicationCard({
  eyebrow,
  title,
  authorLine,
  meta,
  description,
  imageSrc,
  imageWidth,
  imageHeight,
  pdfHref,
  onlineHref,
}) {
  return (
    <section
      aria-label={`Research paper: ${title}`}
      className="overflow-hidden rounded-2xl border border-stone-200/80 bg-gradient-to-br from-stone-50 via-white to-stone-100/70 shadow-sm dark:border-zinc-700/60 dark:from-zinc-800/70 dark:via-zinc-900/70 dark:to-zinc-800/40"
    >
      <div className="grid items-center gap-8 p-5 sm:p-7 lg:grid-cols-[minmax(13rem,0.72fr)_minmax(0,1.28fr)] lg:gap-10 lg:p-9">
        <Link
          href={onlineHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read ${title} on arXiv`}
          className="group relative mx-auto block w-full max-w-[19rem] py-5"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-[13%] inset-y-8 translate-x-4 rotate-[4deg] rounded-xl border border-stone-200 bg-stone-100 shadow-md dark:border-zinc-600 dark:bg-zinc-700"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-[10%] inset-y-7 translate-x-2 rotate-[2deg] rounded-xl border border-stone-200 bg-stone-50 shadow-lg dark:border-zinc-600 dark:bg-zinc-800"
          />
          <span
            className="relative mx-auto block w-[80%] overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-zinc-900/10 transition duration-500 group-hover:-translate-y-1 group-hover:shadow-2xl dark:ring-white/15"
            style={showcaseAspectStyle(imageWidth, imageHeight)}
          >
            <Image
              src={imageSrc}
              alt={`First page of ${title}`}
              fill
              sizes="(min-width: 1024px) 250px, 70vw"
              className="object-cover"
            />
          </span>
        </Link>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-700 dark:text-stone-300">
            {eyebrow}
          </p>
          <h5 className="mt-3 font-display text-2xl font-medium leading-tight tracking-tight text-stone-900 dark:text-stone-100">
            {title}
          </h5>
          <p className="mt-3 text-sm font-semibold text-stone-800 dark:text-stone-200">
            {authorLine}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {meta}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href={onlineHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700 dark:bg-white dark:text-stone-900 dark:hover:bg-stone-200"
            >
              Read on arXiv
              <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href={pdfHref}
              download
              className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white/80 px-4 py-2.5 text-sm font-semibold text-stone-800 transition hover:border-stone-400 hover:bg-white dark:border-zinc-600 dark:bg-zinc-800/80 dark:text-stone-200 dark:hover:border-zinc-500 dark:hover:bg-zinc-800"
            >
              <span aria-hidden="true" className="text-base leading-none">
                ↓
              </span>
              Download PDF
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function AwardFeature({
  eyebrow,
  title,
  organiser,
  distinction,
  category,
  description,
  href,
  image,
  imageAlt,
}) {
  return (
    <section
      aria-label={`${title}: ${distinction}`}
      className="overflow-hidden rounded-[1.75rem] border border-stone-200/80 bg-gradient-to-br from-[#f6f0df] via-[#fbf8ef] to-white shadow-sm dark:border-zinc-700/60 dark:from-[#27251f] dark:via-zinc-900 dark:to-zinc-900"
    >
      <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="flex flex-col justify-center px-6 py-7 sm:px-8 sm:py-9 lg:px-9 lg:py-10">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-sm bg-amber-500 shadow-[0_0_0_4px_rgba(245,158,11,0.12)]"
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-600 dark:text-stone-300">
              {eyebrow}
            </p>
          </div>
          <h5 className="mt-4 max-w-lg font-display text-2xl font-medium leading-tight tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
            {title}
          </h5>
          <p className="mt-2 text-sm font-medium text-stone-600 dark:text-stone-400">
            {organiser}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-stone-950 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white dark:bg-white dark:text-stone-950">
              {distinction}
            </span>
            <span className="rounded-full border border-stone-300/90 bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-stone-700 dark:border-zinc-600 dark:bg-zinc-800/70 dark:text-stone-300">
              {category}
            </span>
          </div>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {description}
          </p>

          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-stone-900 transition hover:text-stone-600 dark:text-stone-100 dark:hover:text-stone-300"
          >
            View official result
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the official Best of Technology Award result"
          className="group relative min-h-[18rem] overflow-hidden border-t border-stone-200/80 bg-stone-200 lg:min-h-[23rem] lg:border-l lg:border-t-0 dark:border-zinc-700/60 dark:bg-zinc-800"
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-center transition duration-700 group-hover:scale-[1.015]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-stone-950/55 via-stone-950/5 to-transparent"
          />
          <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-stone-950/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md sm:bottom-5 sm:left-5">
            Düsseldorf · 2026
          </span>
        </Link>
      </div>
    </section>
  )
}

function CoverageSection({ eyebrow, title, featured = [], additional = [] }) {
  const referenceCount = featured.length + additional.length

  return (
    <section aria-label={eyebrow || title}>
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          {eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
              {eyebrow}
            </p>
          )}
          <h5 className="mt-1.5 font-display text-2xl font-medium tracking-tight text-stone-900 dark:text-stone-100">
            {title}
          </h5>
        </div>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {referenceCount} references
        </span>
      </header>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {featured.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
              'group flex min-h-[8.5rem] flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md dark:border-zinc-700/60 dark:bg-zinc-900/55 dark:hover:border-zinc-600',
              featured.length % 2 === 1 &&
                index === featured.length - 1 &&
                'sm:col-span-2 sm:min-h-[7rem]',
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                {item.kind}
              </span>
              <ArrowUpRightIcon className="h-4 w-4 flex-none text-zinc-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-stone-800 dark:group-hover:text-stone-200" />
            </div>
            <div className="mt-5">
              <p className="text-sm font-bold tracking-tight text-stone-900 dark:text-stone-100">
                {item.publisher}
              </p>
              <p className="mt-1 text-sm leading-snug text-zinc-600 dark:text-zinc-400">
                {item.title}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {additional.length > 0 && (
        <details className="group mt-3 overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-50/70 dark:border-zinc-700/60 dark:bg-zinc-900/40">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-stone-800 transition hover:bg-stone-100/70 dark:text-stone-200 dark:hover:bg-zinc-800/60 [&::-webkit-details-marker]:hidden">
            <span>View all publications &amp; recognition</span>
            <span className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              +{additional.length} more
              <ChevronRightIcon className="h-4 w-4 rotate-90 transition group-open:-rotate-90" />
            </span>
          </summary>
          <div className="border-t border-stone-200/80 bg-white/75 px-5 dark:border-zinc-700/60 dark:bg-zinc-900/55">
            {additional.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link flex flex-col gap-1 border-b border-stone-200/70 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4 dark:border-zinc-700/60"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-stone-900 group-hover/link:text-stone-600 dark:text-stone-100 dark:group-hover/link:text-stone-300">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {item.publisher}
                  </p>
                </div>
                <div className="flex flex-none items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-400 dark:text-zinc-500">
                    {item.kind}
                  </span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-zinc-400 transition group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </details>
      )}
    </section>
  )
}

function MediaPanel({ media }) {
  if (!media) return null
  if (media.kind === 'browser') return <BrowserPreview {...media} />
  if (media.kind === 'video') return <VideoMedia {...media} />
  if (media.kind === 'videoGrid') return <VideoGrid {...media} />
  if (media.kind === 'videoSwitcher') return <VideoSwitcher {...media} />
  if (media.kind === 'videoLibrary') return <ProjectMediaLibrary {...media} />
  if (media.kind === 'keynoteGallery') return <KeynoteGallery {...media} />
  if (media.kind === 'iframe') return <IframeMedia {...media} />
  if (media.kind === 'articleGrid') return <ArticleGrid {...media} />
  return <ImageMedia {...media} />
}

function BulletCard({ bullet, index }) {
  return (
    <div className="group relative rounded-2xl border border-stone-200/70 bg-stone-50/60 p-6 transition hover:border-stone-300 hover:bg-stone-50 dark:border-zinc-700/60 dark:bg-zinc-800/30 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/50">
      <span
        aria-hidden="true"
        className="absolute right-5 top-4 font-display text-xs font-medium tabular-nums text-stone-400/80 dark:text-stone-500/80"
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <p className="pr-8 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
        {bullet}
      </p>
    </div>
  )
}

function ChapterTitleFlag({ locale }) {
  if (locale === 'de') {
    return (
      <span
        className="mr-2.5 inline-block text-[1.15em] leading-none"
        aria-hidden="true"
      >
        🇩🇪
      </span>
    )
  }
  if (locale === 'en') {
    return (
      <span
        className="mr-2.5 inline-block text-[1.15em] leading-none"
        aria-hidden="true"
      >
        🇬🇧
      </span>
    )
  }
  return null
}

function ChapterExploreCta({ cta, onSelect }) {
  return (
    <div className="mt-8 flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-2xl border border-stone-200/80 bg-gradient-to-b from-stone-50/80 to-white/90 px-5 py-4 sm:gap-x-6 sm:px-6 sm:py-5 dark:border-zinc-700/60 dark:from-zinc-800/40 dark:to-zinc-900/30">
      <p className="min-w-0 flex-1 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        {cta.text}
      </p>
      <button
        type="button"
        onClick={() => onSelect(cta.targetChapterId)}
        className="inline-flex shrink-0 items-center rounded-lg border border-stone-200/90 bg-white px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-stone-300 hover:bg-stone-50 hover:shadow-sm active:scale-[0.99] dark:border-zinc-600/70 dark:bg-zinc-800/90 dark:text-stone-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-800"
      >
        {cta.label}
      </button>
    </div>
  )
}

function LinkPills({ links }) {
  if (!links?.length) return null
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => {
        const isExternal = link.href.startsWith('http')
        return (
          <Link
            key={link.href}
            href={link.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-stone-800 transition hover:border-stone-400 hover:bg-stone-50 dark:border-zinc-700/60 dark:bg-zinc-900/40 dark:text-stone-200 dark:hover:border-zinc-500 dark:hover:bg-zinc-800/60"
          >
            {link.label}
          </Link>
        )
      })}
    </div>
  )
}

/** Renders the inner body of either a chapter or a single panel:
 *  optional title + body paragraph + 2-col bullet cards + link pills + media.
 */
function ContentBody({
  content,
  showTitle = true,
  chapterNav,
  onSelectChapter,
}) {
  return (
    <>
      {(showTitle && content.title) || content.body ? (
        <>
          {showTitle && content.title && (
            <div className="flex items-start justify-between gap-4">
              <h4 className="min-w-0 max-w-3xl flex-1 font-display text-2xl font-medium tracking-tight text-stone-900 sm:text-[1.75rem] dark:text-stone-100">
                {content.titleFlag && (
                  <ChapterTitleFlag locale={content.titleFlag} />
                )}
                {content.title}
              </h4>
              {chapterNav && <ChapterNavButtons {...chapterNav} />}
            </div>
          )}
          {content.body && (
            <p
              className={clsx(
                'max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400',
                showTitle && content.title ? 'mt-4' : 'mt-0',
              )}
            >
              {content.body}
            </p>
          )}
        </>
      ) : null}

      {content.exploreCta && onSelectChapter && (
        <ChapterExploreCta
          cta={content.exploreCta}
          onSelect={onSelectChapter}
        />
      )}

      {content.bullets?.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {content.bullets.map((bullet, idx) => (
            <BulletCard key={idx} bullet={bullet} index={idx} />
          ))}
        </div>
      )}

      {content.links?.length > 0 && (
        <div className="mt-6">
          <LinkPills links={content.links} />
        </div>
      )}

      {content.publication && (
        <div className="mt-8">
          <PublicationCard {...content.publication} />
        </div>
      )}

      {content.mediaNote && (
        <p className="mt-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {content.mediaNote}
        </p>
      )}

      {content.media && (
        <div className={content.mediaNote ? 'mt-4' : 'mt-8'}>
          <MediaPanel media={content.media} />
        </div>
      )}

      {content.coverage && (
        <div className="mt-10">
          <CoverageSection {...content.coverage} />
        </div>
      )}
    </>
  )
}

function ChapterTabBar({ chapters, activeId, onSelect }) {
  return (
    <nav
      aria-label="Chapters"
      className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <ol className="flex min-w-max gap-2">
        {chapters.map((chapter, idx) => {
          const isActive = chapter.id === activeId
          return (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => onSelect(chapter.id)}
                aria-pressed={isActive}
                className={clsx(
                  'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition',
                  isActive
                    ? 'border-stone-900 bg-stone-900 text-white shadow-sm dark:border-white dark:bg-white dark:text-stone-900'
                    : 'border-stone-200/80 bg-white/70 text-zinc-700 hover:border-stone-400 hover:bg-stone-50 hover:text-stone-900 dark:border-zinc-700/60 dark:bg-zinc-900/40 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:bg-zinc-800/60 dark:hover:text-stone-100',
                )}
              >
                <span
                  className={clsx(
                    'font-display text-[10px] font-medium tabular-nums tracking-normal',
                    isActive
                      ? 'text-white/70 dark:text-stone-900/60'
                      : 'text-stone-400 dark:text-stone-500',
                  )}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {chapter.label}
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function Walkthrough({ role, activeChapterId, onChapterChange }) {
  const chapter =
    role.tabs.find((entry) => entry.id === activeChapterId) ?? role.tabs[0]
  const activeIndex = role.tabs.findIndex((entry) => entry.id === chapter.id)
  const prevChapter = activeIndex > 0 ? role.tabs[activeIndex - 1] : null
  const nextChapter =
    activeIndex < role.tabs.length - 1 ? role.tabs[activeIndex + 1] : null

  const chapterNav = {
    onPrev: prevChapter ? () => onChapterChange(prevChapter.id) : undefined,
    onNext: nextChapter ? () => onChapterChange(nextChapter.id) : undefined,
    prevLabel: prevChapter?.label,
    nextLabel: nextChapter?.label,
  }

  return (
    <div className="mt-5">
      <ChapterTabBar
        chapters={role.tabs}
        activeId={chapter.id}
        onSelect={onChapterChange}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={`${role.id}-${chapter.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <ContentBody
            content={chapter}
            showTitle
            chapterNav={chapterNav}
            onSelectChapter={onChapterChange}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function SinglePanel({ content }) {
  return (
    <div className="mt-7">
      <ContentBody content={content} showTitle={Boolean(content.title)} />
    </div>
  )
}

export function ExperienceJourney() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const sectionRef = useRef(null)
  const hasScrolledRef = useRef(false)

  const initialSelection = useMemo(
    () =>
      resolveExperienceSelection(
        searchParams.get('role') ?? experience[0].id,
        searchParams.get('chapter'),
      ),
    [searchParams],
  )

  const [activeRoleId, setActiveRoleId] = useState(initialSelection.roleId)
  const [activeChapterId, setActiveChapterId] = useState(
    initialSelection.chapterId,
  )

  const role = useMemo(
    () =>
      experience.find((entry) => entry.id === activeRoleId) ?? experience[0],
    [activeRoleId],
  )

  const isWalkthrough = role.tabs.length > 1

  const updateUrl = useCallback(
    (roleId, chapterId) => {
      const selectedRole =
        experience.find((entry) => entry.id === roleId) ?? experience[0]
      const params = new URLSearchParams()
      params.set('role', selectedRole.id)
      if (selectedRole.tabs.length > 1 && chapterId) {
        params.set('chapter', chapterId)
      }
      router.replace(`${pathname}?${params.toString()}`, {
        scroll: false,
      })
    },
    [pathname, router],
  )

  useEffect(() => {
    const roleParam = searchParams.get('role')
    const chapterParam = searchParams.get('chapter')
    if (!roleParam && !chapterParam) return

    const next = resolveExperienceSelection(roleParam, chapterParam)
    setActiveRoleId(next.roleId)
    setActiveChapterId(next.chapterId)

    if (!hasScrolledRef.current) {
      hasScrolledRef.current = true
      requestAnimationFrame(() => {
        sectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
    }
  }, [searchParams])

  const handleRoleSelect = useCallback(
    (roleId) => {
      const next = resolveExperienceSelection(roleId, activeChapterId)
      setActiveRoleId(next.roleId)
      setActiveChapterId(next.chapterId)
      updateUrl(next.roleId, next.chapterId)
    },
    [activeChapterId, updateUrl],
  )

  const handleChapterChange = useCallback(
    (chapterId) => {
      setActiveChapterId(chapterId)
      updateUrl(activeRoleId, chapterId)
    },
    [activeRoleId, updateUrl],
  )

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Experience"
      className="mt-14 scroll-mt-28 sm:mt-20"
    >
      <div className="mb-6 flex items-baseline justify-between gap-6 border-b border-stone-200/70 pb-3 dark:border-zinc-700/60">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-700 dark:text-stone-300">
          Experience
        </p>
        <p className="hidden text-xs text-zinc-500 sm:block dark:text-zinc-400">
          Pick a station to open the full case study.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8 xl:gap-10">
        <div>
          <CareerRail
            roles={careerRoles}
            activeId={activeRoleId}
            onSelect={handleRoleSelect}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={role.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-3xl border border-stone-200/80 bg-white/70 p-5 shadow-sm sm:p-6 lg:p-8 dark:border-zinc-700/60 dark:bg-zinc-900/40"
          >
            <header>
              <div className="flex flex-wrap items-start gap-4">
                <div className="flex h-14 w-14 flex-none items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-900/5 dark:bg-zinc-800 dark:ring-white/10">
                  <Image
                    src={role.logo}
                    alt=""
                    className="h-10 w-10 rounded-xl object-cover"
                    unoptimized
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-700 dark:text-stone-300">
                    {role.company}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium tracking-tight text-stone-900 sm:text-3xl dark:text-stone-100">
                    {role.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarIcon className="h-3.5 w-3.5" />
                      {role.period}
                    </span>
                    {role.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPinIcon className="h-3.5 w-3.5" />
                        {role.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {role.headline && !isWalkthrough && (
                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700 dark:text-stone-300">
                  {role.headline}
                </p>
              )}
              {role.summary && !isWalkthrough && (
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {role.summary}
                </p>
              )}
            </header>

            {isWalkthrough ? (
              <Walkthrough
                role={role}
                activeChapterId={activeChapterId}
                onChapterChange={handleChapterChange}
              />
            ) : (
              <SinglePanel content={role.tabs[0]} />
            )}
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  )
}
