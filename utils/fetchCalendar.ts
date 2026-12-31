// utils/fetchCalendar.ts
import fs from 'fs/promises'

const FEEDS: Record<string, string> = {
  // file name: text to match in the event title
  'first-steps': 'First Steps',
  'discoverers': 'Discoverers',
  'coffee-morning': 'Coffee Morning',
  'all': '', // all events
}

function filterICS(ics: string, match: string) {
  return ics.replace(/BEGIN:VEVENT[\s\S]*?END:VEVENT\r?\n?/g, block => {
    const unfolded = block.replace(/\r?\n[ \t]/g, '')
    const title = unfolded.match(/^SUMMARY[^:\r\n]*:(.*)$/m)?.[1] ?? ''
    return title.toLowerCase().includes(match.toLowerCase()) ? block : ''
  })
}

export async function fetchCalendarEvents() {
  const feedUrl = process.env.EVENTS_ICAL_FEED
  if (!feedUrl) throw new Error('Missing EVENTS_ICAL_FEED')

  const response = await fetch(feedUrl)
  if (!response.ok) throw new Error(`Calendar fetch failed: ${response.status}`)
  const ics = await response.text()
  if (!ics.includes('BEGIN:VCALENDAR')) throw new Error('Response is not an ICS file')

  await fs.mkdir('public/calendar', { recursive: true })
  await fs.writeFile('public/calendar/calendar.ics', ics, 'utf-8')
  for (const [name, match] of Object.entries(FEEDS)) {
    await fs.writeFile(`public/calendar/${name}.ics`, filterICS(ics, match), 'utf-8')
  }
  return ics
}
