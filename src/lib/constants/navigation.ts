export const NAV_ITEMS = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Shop',
    subItems: [], // Will be populated with categories
  },
  {
    label: 'New Arrivals',
    href: '/products?sort=newest',
  },
  {
    label: 'Collections',
    href: '/collections',
  },
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
]

export const FOOTER_LINKS = {
  shop: [
    { label: 'All Products', href: '/products' },
    { label: 'New Arrivals', href: '/products?sort=newest' },
    { label: 'Best Sellers', href: '/products?sort=popular' },
    { label: 'Sale', href: '/products?onSale=true' },
    { label: 'Collections', href: '/collections' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Returns & Exchanges', href: '/returns' },
    { label: 'Size Guide', href: '/size-guide' },
    { label: 'FAQ', href: '/faq' },
  ],
}

export const SOCIAL_LINKS = [
  { name: 'Instagram', icon: Instagram, url: 'https://instagram.com' },
  { name: 'Facebook', icon: Facebook, url: 'https://facebook.com' },
  { name: 'Twitter', icon: Twitter, url: 'https://twitter.com' },
  { name: 'YouTube', icon: Youtube, url: 'https://youtube.com' },
  { name: 'Pinterest', icon: Pinterest, url: 'https://pinterest.com' },
]

export const CONTACT_INFO = [
  {
    label: 'Email',
    value: 'hello@look-fashion.com',
    icon: Mail,
  },
  {
    label: 'Phone',
    value: '+1 (555) 123-4567',
    icon: Phone,
  },
  {
    label: 'Address',
    value: '123 Fashion Ave, New York, NY 10001',
    icon: MapPin,
  },
]