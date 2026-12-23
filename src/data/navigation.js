export const catalogueLinks = [
  { label: 'Minimalist Lounge', to: '/catalogue#cat-lounge' },
  { label: 'Monolith Tables', to: '/catalogue#cat-tables' },
  { label: 'Architectural Lighting', to: '/catalogue#cat-lighting' },
  { label: 'Bespoke Textiles', to: '/catalogue#cat-textiles' },
]

export const atelierLinks = [
  { label: 'Design Philosophy', to: '/atelier#at-philosophy' },
  { label: 'Material Provenance', to: '/atelier#at-provenance' },
  { label: 'Sustainable Woodcraft', to: '/atelier#at-woodcraft' },
  { label: 'Press & Awards', to: '/atelier#at-press' },
]

export const mainNav = [
  { label: 'Home', to: '/' },
  {
    label: 'Catalogue',
    to: '/catalogue',
    heading: 'Collections',
    children: catalogueLinks,
  },
  {
    label: 'Atelier',
    to: '/atelier',
    heading: 'The Studio',
    children: atelierLinks,
  },
  { label: 'Inquire', to: '/inquire' },
]
