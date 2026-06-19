export interface Product {
  id: string
  name: string
  tagline: string
  price: number
  mrp: number
  rating: number
  reviews: number
  badge?: 'New' | 'Bestseller' | 'Limited'
  swatch: string
  swatchDeep: string
}

export const products: Product[] = [
  {
    id: 'choco-truffle-box',
    name: 'Choco Truffle Box',
    tagline: 'Velvet truffles, cocoa-dusted',
    price: 249,
    mrp: 299,
    rating: 4.7,
    reviews: 1248,
    badge: 'Bestseller',
    swatch: '#5c3a24',
    swatchDeep: '#3a2316',
  },
  {
    id: 'hazelnut-crunch-bar',
    name: 'Hazelnut Crunch Bar',
    tagline: 'Roasted hazelnut, milk chocolate',
    price: 60,
    mrp: 70,
    rating: 4.6,
    reviews: 2031,
    swatch: '#7a4a28',
    swatchDeep: '#4b2e1f',
  },
  {
    id: 'dark-65-intense',
    name: 'Dark 65% Intense',
    tagline: 'Bold, bittersweet, single-origin',
    price: 90,
    mrp: 100,
    rating: 4.5,
    reviews: 876,
    badge: 'New',
    swatch: '#3a241a',
    swatchDeep: '#1d0d07',
  },
  {
    id: 'caramel-swirl-bar',
    name: 'Caramel Swirl Bar',
    tagline: 'Salted caramel ribboned through milk choc',
    price: 65,
    mrp: 75,
    rating: 4.8,
    reviews: 1560,
    badge: 'Bestseller',
    swatch: '#c68e17',
    swatchDeep: '#8a5f0e',
  },
  {
    id: 'festive-gift-hamper',
    name: 'Festive Gift Hamper',
    tagline: 'Assorted favourites, gift-boxed',
    price: 599,
    mrp: 749,
    rating: 4.9,
    reviews: 432,
    badge: 'Limited',
    swatch: '#9c3329',
    swatchDeep: '#6e221b',
  },
  {
    id: 'almond-praline-bites',
    name: 'Almond Praline Bites',
    tagline: 'Crunchy almond praline, milk shell',
    price: 180,
    mrp: 210,
    rating: 4.6,
    reviews: 690,
    swatch: '#7a4a28',
    swatchDeep: '#4b2e1f',
  },
  {
    id: 'mint-choc-crisp',
    name: 'Mint Choc Crisp',
    tagline: 'Cool mint, crisp dark chocolate',
    price: 55,
    mrp: 65,
    rating: 4.4,
    reviews: 510,
    swatch: '#2a140c',
    swatchDeep: '#1d0d07',
  },
  {
    id: 'classic-milk-bar',
    name: 'Classic Milk Bar',
    tagline: 'The original Fantastik favourite',
    price: 50,
    mrp: 55,
    rating: 4.7,
    reviews: 3402,
    badge: 'Bestseller',
    swatch: '#8a5a32',
    swatchDeep: '#4b2e1f',
  },
]
