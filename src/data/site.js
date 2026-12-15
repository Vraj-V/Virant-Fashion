// Routes that exist besides "/" (each renders PlaceholderPage until built out)
export const PAGES = [
  { path: 'about', title: 'About Us' },
  { path: 'women', title: "Women's Collection" },
  { path: 'men', title: "Men's Collection" },
  { path: 'kids', title: "Kids' Collection" },
  { path: 'contact', title: 'Contact Us' },
  { path: 'sign-in', title: 'Sign In / Register' },
  { path: 'terms', title: 'Terms & Conditions' },
  { path: 'privacy', title: 'Privacy Policy' },
  { path: 'shipping', title: 'Shipping Policy' },
  { path: 'refund', title: 'Refund Policy' },
]

export const HEADER_LINKS = [
  { label: 'Home', to: '/', dropdown: false },
  { label: 'About us', to: '/about', dropdown: false },
  { label: 'Women', to: '/women', dropdown: true },
  { label: 'Men', to: '/men', dropdown: true },
  { label: 'Kids', to: '/kids', dropdown: true },
  { label: 'Contact Us', to: '/contact', dropdown: false },
]

export const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Women’s Collection', to: '/women' },
  { label: 'Men’s Collection', to: '/men' },
  { label: "Kids' Collection", to: '/kids' },
  { label: 'Contact Us', to: '/contact' },
]

export const SERVICE_LINKS = [
  { label: 'Sign In / Register', to: '/sign-in' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Shipping Policy', to: '/shipping' },
  { label: 'Refund Policy', to: '/refund' },
]

export const SOCIALS = [
  { name: 'Facebook', icon: 'social-facebook.svg' },
  { name: 'Twitter', icon: 'social-twitter.svg' },
  { name: 'Pinterest', icon: 'social-pinterest.svg' },
  { name: 'Instagram', icon: 'social-instagram.svg' },
]
