export const navItems = [
  { id: 'beranda', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'tentang', label: 'About' },
  { id: 'galeri', label: 'Gallery' },
  { id: 'kontak', label: 'Contact' },
] as const

export const galleryImages = [
  {
    src: '/images/interior-window.jpg',
    width: 1152,
    height: 864,
    caption: 'Morning light at the window bar',
  },
  {
    src: '/images/pour-latte-art.jpg',
    width: 864,
    height: 1152,
    caption: 'Rosetta, poured to order',
  },
  {
    src: '/images/gallery-morning.jpg',
    width: 1344,
    height: 756,
    caption: 'The bar before the first guest',
  },
  {
    src: '/images/pour-over.jpg',
    width: 895,
    height: 1120,
    caption: 'Hand-poured V60, one cup at a time',
  },
  {
    src: '/images/friends-table.jpg',
    width: 1344,
    height: 756,
    caption: 'Long talks, slow refills',
  },
  {
    src: '/images/interior-hall.jpg',
    width: 895,
    height: 1120,
    caption: 'Evening at the roastery bar',
  },
  {
    src: '/images/gallery-evening.jpg',
    width: 1344,
    height: 756,
    caption: 'Braga after dark',
  },
  {
    src: '/images/roastery.jpg',
    width: 864,
    height: 1152,
    caption: 'Cooling tray, Tuesday roast',
  },
  {
    src: '/images/gallery-afternoon.jpg',
    width: 895,
    height: 1120,
    caption: 'Golden hour on the bench',
  },
] as const

export const testimonials = [
  {
    quote:
      'Senja is the only place I can open a laptop and actually finish a sentence. The Caramel Cloud is dangerously good — I have stopped pretending I will order anything else.',
    name: 'Nadia Prameswari',
    detail: 'Freelance designer · regular since 2021',
    avatar: '/images/avatar-1.jpg',
  },
  {
    quote:
      'I have had pour-overs in Melbourne and Tokyo, and the Gayo they brew here holds its own. Quiet room, warm staff, zero pretension.',
    name: 'Bagas Prasetyo',
    detail: 'Weekend cyclist · filter coffee nerd',
    avatar: '/images/avatar-2.jpg',
  },
  {
    quote:
      'We came for a quick meeting and stayed three hours. The light, the plants, the playlist — nobody rushed us once. It feels like a friend’s living room that happens to serve remarkable coffee.',
    name: 'Alina Yusuf',
    detail: 'Architect · works from the corner table',
    avatar: '/images/avatar-3.jpg',
  },
] as const

export const openingHours = [
  { label: 'Mon — Thu', days: [1, 2, 3, 4], open: '07:00', close: '22:00', openMinutes: 420, closeMinutes: 1320 },
  { label: 'Fri — Sat', days: [5, 6], open: '07:00', close: '24:00', openMinutes: 420, closeMinutes: 1440 },
  { label: 'Sunday', days: [0], open: '08:00', close: '22:00', openMinutes: 480, closeMinutes: 1320 },
] as const

export const address = {
  line1: 'Jl. Braga No. 112, Sumur Bandung',
  line2: 'Bandung, West Java 40111',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jalan+Braga+Bandung',
}

export const contactDetails = {
  phone: '+62 812-3456-7890',
  phoneHref: 'tel:+6281234567890',
  email: 'hello@senja.coffee',
}

export function getOpenStatus(now: Date) {
  const day = now.getDay()
  const minutes = now.getHours() * 60 + now.getMinutes()
  const today = openingHours.find((entry) => (entry.days as readonly number[]).includes(day))

  if (!today) return { isOpen: false, label: 'Closed today' }

  if (minutes >= today.openMinutes && minutes < today.closeMinutes) {
    return { isOpen: true, label: `Open now · until ${today.close}` }
  }

  if (minutes < today.openMinutes) {
    return { isOpen: false, label: `Closed · opens ${today.open}` }
  }

  return { isOpen: false, label: 'Closed for today' }
}
