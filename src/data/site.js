/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — edit this one file to update brand and
 *  contact details everywhere on the website.
 *  Anything in [SQUARE BRACKETS] is a placeholder to replace.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'Shalom Studio',
  motto: 'Designed for Peace. Crafted for Life.',
  tagline: 'Interiors and Architecture', // from the logo pack; replace with [TAGLINE] if you prefer another
  city: 'Bangalore',
  region: 'Karnataka',
  country: 'India',
  url: 'https://shalomstudio.in',

  phone: '+91 91803 70969', // display format, e.g. +91 98765 43210
  phoneHref: '919180370969', // digits only with country code, e.g. 919876543210 — leave empty until real
  whatsapp: '+91 91803 70969',
  whatsappHref: '919180370969', // digits only with country code, e.g. 919876543210 — leave empty until real
  email: 'md@shalomstudio.com',
  address: 'Battarahalli, Bengaluru',
  postalCode: '560036',
  mapUrl: 'https://maps.app.goo.gl/idvg3SpU1Wmquvcr7', // opens the studio in Google Maps
  hours: '10:00 AM – 7:00 PM',
  mapEmbedUrl: 'https://www.google.com/maps?q=7J5V2MFX%2B86F&z=17&output=embed', // map shown on the Contact page

  social: {
    instagram: '', // full profile URLs — empty links show as disabled
    facebook: '',
    pinterest: '',
    youtube: '',
  },

  whatsappMessage: 'Hello! I would like to discuss interiors for my home.',
}

export const isSet = (value) => Boolean(value) && !/^\[.*\]$/.test(value)

export const telLink = () => (site.phoneHref ? `tel:+${site.phoneHref}` : null)
export const mailLink = () => (isSet(site.email) ? `mailto:${site.email}` : null)
export const whatsappLink = (text = site.whatsappMessage) =>
  site.whatsappHref ? `https://wa.me/${site.whatsappHref}?text=${encodeURIComponent(text)}` : null

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Wallpapers', to: '/wallpapers' },
  { label: 'Contact', to: '/contact' },
]
