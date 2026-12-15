// `crop` = how Figma positions the source image inside its frame (percent of frame size)

export const COLLECTIONS = [
  {
    title: 'Men’s Collection',
    description: ['Men’s clothing combines style, comfort,', 'and functionality for every occasion'],
    to: '/men',
    image: 'collection-men.png',
    crop: { w: 100, h: 130.91, l: -0.97, t: -4.56 },
  },
  {
    title: "Women's Collection",
    description: ['Women’s clothing offers a perfect blend of', 'style, elegance, and comfort for every occasion.'],
    to: '/women',
    image: 'collection-women.png',
    crop: { w: 100, h: 116.64, l: 0, t: -9.9 },
  },
  {
    title: 'Kids Collection',
    description: ['Kids’ clothing is designed to combine comfort,', 'durability, and fun styles for every adventure.'],
    to: '/kids',
    image: 'collection-kids.png',
    crop: { w: 108.28, h: 125.67, l: 0, t: -8.45 },
  },
]

export const CATEGORIES = [
  { title: 'Suits', image: 'category-suits.png', to: '/men' },
  { title: 'Kurtas', image: 'category-kurtas.png', to: '/women' },
  { title: 'Sarees', image: 'category-sarees.png', to: '/women' },
  { title: 'Dresses', image: 'category-dresses.png', to: '/women' },
]

// Gradient overlay behind the category labels (same crop on every card)
export const CATEGORY_OVERLAY = {
  image: 'category-overlay.png',
  crop: { w: 512.32, h: 967.16, l: -176.98, t: -708.58 },
}

export const MENSWEAR = [
  {
    title: 'Timeless Menswear Styles',
    image: 'menswear-timeless.png',
    crop: { w: 105.09, h: 111.48, l: -2.54, t: -5.74 },
  },
  {
    title: 'Festive Fits at Great Prices',
    image: 'menswear-festive.png',
    crop: { w: 100, h: 127.56, l: 0, t: -2.51 },
  },
]

export const KIDS_ITEMS = [
  { title: 'Ethnic Sets', image: 'kids-ethnic-sets.png' },
  { title: 'Frocks', image: 'kids-frocks.png' },
  { title: 'Kurta Sets', image: 'kids-kurta-sets.png' },
  { title: 'Co-Ords', image: 'kids-co-ords.png' },
]

export const FEATURES = [
  {
    title: 'Fast Delivery',
    text: 'We provide fast delivery to our customers',
    icon: 'feature-delivery.svg',
    iconBox: { left: 158.89, top: 30.32, w: 67.92, h: 67.92 },
  },
  {
    title: 'Easy Return',
    text: 'We provide easy return policy.',
    icon: 'feature-return.svg',
    iconBox: { left: 158.89, top: 30.32, w: 67.92, h: 67.92 },
    // the asset only covers the inner group of the 67.92px icon frame
    inner: { frame: '9.53% 12.5% 8.33% 12.5%', bleed: { t: 3.26, r: 3.57, b: 1.8, l: 3.57 } },
  },
  {
    title: 'Online Support',
    text: 'We give 24/7 online support',
    icon: 'feature-support.svg',
    iconBox: { left: 162.52, top: 43.06, w: 59.43, h: 42.45 },
  },
  {
    title: 'Best Offers',
    text: 'We give best offers to our customers',
    icon: 'feature-offers.svg',
    iconBox: { left: 164.95, top: 36.02, w: 56.53, h: 56.53 },
  },
]

// Order and sizes as laid out in Figma
export const PROMO_BANNER = {
  image: 'banner.png',
  alt: 'Time for fun in the sun - trendy vacation wear',
  cta: {
    to: '/women',
    label: 'Shop now - trendy vacation wear',
    // button position inside the banner, in % of its 1920 x 745 area
    box: { left: 66.6, top: 71.2, width: 16.5, height: 11.2 },
  },
}

export const BRAND_LOGOS = [
  { file: 'brand-3.svg', width: 242.533 },
  { file: 'brand-4.svg', width: 238.263 },
  { file: 'brand-5.svg', width: 239.682 },
  { file: 'brand-1.svg', width: 289.639 },
  { file: 'brand-2.svg', width: 239.682 },
]