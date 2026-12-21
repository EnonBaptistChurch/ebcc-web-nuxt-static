export interface EventLink {
  text: string;
  url: string;
}

export interface EventCardItem {
  id: string;
  day: string;
  time: string;
  title: string;
  url?: string;
  image?: string;
  imageAlt?: string;
  description?: string;
  note?: string;
  additionalLinks?: EventLink[];
  cancelled?: boolean;
}

export const eventCardsData: EventCardItem[] = [
  {
    id: 'sunday-club',
    day: 'Sunday',
    time: '9.45am',
    title: 'Sunday Club',
    url: '/whats-on/sunday-club/',
    image: '/images/events/SCP-2026-07-12/4-768.webp',
    note: 'for children aged 4 to 15'
  },
  {
    id: 'ypf',
    day: 'Sunday',
    time: '9.45am',
    title: 'YPF',
    // url: '/whats-on/ypf/',
  },
  {
    id: 'morning-worship',
    day: 'Sunday',
    time: '11.15am',
    title: 'Morning Worship',
    url: '/whats-on/sunday-services/#morning',
    // image: '/images/whats-on/morning-worship.jpg'
  },
  {
    id: 'sunday-prayer',
    day: 'Sunday',
    time: '6.00pm',
    title: 'Prayer Time',
    url: '/whats-on/sunday-prayer/',
    // image: '/images/whats-on/sunday-prayer.jpg',
    note: 'Every Sunday other than First Sunday of the month'
  },
  {
    id: 'evening-worship',
    day: 'Sunday',
    time: '6.30pm',
    title: 'Evening Worship',
    url: '/whats-on/sunday-services/#evening',
    // image: '/images/whats-on/evening-worship.jpg'
  },
  {
    id: 'bible-study',
    day: 'Wednesday',
    time: '7.30pm',
    title: 'Bible Study and Prayer Meeting',
    url: '/whats-on/bible-study/',
    // image: '/images/whats-on/bible-study.jpg'
  },
  {
    id: 'small-groups',
    day: 'Wednesday',
    time: '10.00am & 7.45pm',
    title: 'Monthly Small Groups',
    url: '/whats-on/monthly-small-groups/',
    image: '/images/resources/StudyGuides/focus-on-faith-320.webp',
    note: 'Last Wednesday of Month'
  },
  {
    id: 'first-steps',
    day: 'Thursday',
    time: '9.00am',
    title: 'First Steps – Toddler Group',
    url: '/whats-on/first-steps/',
    image: '/images/whats-on/first-steps/landscape-1920.webp',
    note: 'term-time',
    // description: 'For parents, carers, and pre-school children. Parents/Carers need to stay with their children.'
  },
  {
    id: 'ladies-meeting',
    day: 'Thursday',
    time: '1.45pm',
    title: 'Ladies Meeting',
    url: '/whats-on/ladies-meetings/',
    image: '/images/whats-on/ladies-meeting/hero.jpeg',
    note: '1st and 3rd Thursday each month'
  },
  {
    id: 'coffee-morning',
    day: 'Friday',
    time: '10.00am – 11.30am',
    title: 'Coffee Morning',
    note: 'every fortnight',
    url: '/whats-on/coffee-morning/',
    // image: '/images/whats-on/coffee-morning.jpg',
    additionalLinks: [{ text: 'Contact us for details', url: '/contact-us/' }]
 },
  {
    id: 'discoverers',
    day: 'Friday',
    time: '7.30pm',
    title: 'Discoverers',
    url: '/whats-on/youth/',
    image: '/images/whats-on/discoverers/hero.jpeg',
    note: 'term-time - fortnightly',
    description: 'Youth meeting for 11-16 year olds',
    additionalLinks: [{ text: 'Contact us for details', url: '/contact-us/' }]
  }
];