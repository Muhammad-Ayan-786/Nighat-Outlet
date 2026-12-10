/**
 * Business details.
 * NOTE: Area (Ormonde, 2091) is confirmed. Street, phone, WhatsApp and email are PLACEHOLDERS.
 * Replace them with the client's real details before going live.
 */
export const SITE = {
  name: "Nighat's Outlet",
  tagline: 'Bridal Couture & Fine Jewellery',
  city: 'Johannesburg',
  whatsapp: '27110000000', // international format, no "+" (placeholder)
  phoneDisplay: '+27 11 000 0000',
  email: 'hello@nighatsoutlet.co.za',
  address: ['Ormonde', 'Johannesburg, 2091', 'South Africa'],
  mapQuery: 'Ormonde, Johannesburg, 2091, South Africa',
  hours: [
    ['Monday to Friday', '09:30 to 17:30'],
    ['Saturday', '09:00 to 15:00'],
    ['Sunday', 'By appointment'],
  ],
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
  ],
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/collection', label: 'Collection' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function whatsappLink(message = "Hello Nighat's Outlet, I'd love to book a fitting.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}
