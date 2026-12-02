import { SpeakingShowcase } from '@/components/SpeakingShowcase'
import { getAllSpeakings } from '@/lib/speakings'
import { createPageMetadata } from '@/lib/seo'

export const metadata = createPageMetadata({
  title: 'Speaking',
  description:
    'Keynotes, conference talks, executive workshops and more than 100 public AI education sessions by Christian Nicolussi.',
  path: '/speaking',
})

function dateLabel(date) {
  return new Intl.DateTimeFormat('en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}

export default async function Speaking() {
  const speakings = await getAllSpeakings()
  const events = speakings
    .sort((a, z) => +new Date(z.date) - +new Date(a.date))
    .map(({ slug, title, date, location }) => ({
      slug,
      title,
      location,
      dateLabel: dateLabel(date),
    }))

  return <SpeakingShowcase events={events} />
}
