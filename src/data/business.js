export const BUSINESS_INFO = {
  name: 'VEDAI ENGINEERING WORKS',
  shortName: 'Vedai Engineering',
  tagline: 'Precision Engineering. Reliable Workmanship.',
  proprietor: 'S. P. Selvaraj',
  categories: [
    'Marine Engineering',
    'General Engineering',
    'Automobile Engineering',
  ],
  primaryServices: ['Lathe Works', 'Welding Works'],
  address: {
    line1: 'No. 19-A, Melamadavilagam',
    city: 'Vedaraniam',
    postalCode: '614810',
    district: 'Nagapattinam District',
    state: 'Tamil Nadu',
    country: 'India',
    full: 'No. 19-A, Melamadavilagam, Vedaraniam - 614810, Nagapattinam District, Tamil Nadu, India.',
  },
  phones: [
    {
      display: '94434 10190',
      href: 'tel:+919443410190',
      raw: '+91 94434 10190',
    },
    {
      display: '98653 26590',
      href: 'tel:+919865326590',
      raw: '+91 98653 26590',
    },
  ],
  whatsapp: {
    number: '919443410190',
    display: '+91 94434 10190',
    defaultMessage:
      'Hello Vedai Engineering Works, I would like to enquire about an engineering requirement.',
    getUrl: (customMessage) => {
      const text = encodeURIComponent(
        customMessage ||
          'Hello Vedai Engineering Works, I would like to enquire about an engineering requirement.'
      )
      return `https://wa.me/919443410190?text=${text}`
    },
  },
  email: 'andrewjuliya190@gmail.com',
  emailHref: 'mailto:andrewjuliya190@gmail.com',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=No.+19-A%2C+Melamadavilagam%2C+Vedaraniam%2C+614810%2C+Tamil+Nadu%2C+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Vedaraniam%2C%20Nagapattinam%2C%20Tamil%20Nadu%20614810&t=&z=14&ie=UTF8&iwloc=&output=embed',
}
