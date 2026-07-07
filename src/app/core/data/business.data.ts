export const BUSINESS = {
  name: 'Dragonfly Contractors',
  legalName: 'Dragonfly Contractors',
  foundedYear: 2010,
  domain: 'dragonflycontractors.com',
  siteUrl: 'https://dragonflycontractors.com',
  phoneDisplay: '081 478 1196',
  phoneHref: 'tel:+27814781196',
  whatsappNumber: '27814781196',
  get whatsappHref(): string {
    return `https://wa.me/${this.whatsappNumber}`;
  },
  whatsappMessage: 'Hi Dragonfly Contractors, I would like to get a quote for a job.',
  get whatsappHrefWithMessage(): string {
    return `${this.whatsappHref}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  email: 'dragonflycontractorssa@gmail.com',
  addressLocality: 'Johannesburg',
  addressRegion: 'Gauteng',
  addressCountry: 'ZA',
  serviceArea: 'Gauteng',
  formspreeEndpoint: 'https://formspree.io/f/mqevjrpn',
} as const;

export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/projects', label: 'Projects & Clients' },
  { path: '/contact', label: 'Contact' },
];

export const CLIENT_PARTNERS = [
  {
    name: 'Wakefields',
    description:
      'A long-standing property management partner supporting maintenance across managed residential portfolios.',
  },
  {
    name: 'Kyalami Hills Lifestyle Complex',
    description:
      'Ongoing multi-trade maintenance and repair support for this managed residential lifestyle estate.',
  },
  {
    name: 'Kyalami Hills Business Park',
    description:
      'Reliable contracting and maintenance services keeping commercial units and common areas in good repair.',
  },
];
