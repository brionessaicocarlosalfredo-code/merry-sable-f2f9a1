export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  flavor: string
  badge?: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Tropical Burst',
    image: '/placeholder.png',
    description:
      'A vibrant blend of mango, pineapple, and passion fruit packed with natural vitamins and antioxidants. Cold-pressed to preserve every drop of goodness from sun-ripened tropical fruits.',
    shortDescription: 'Mango · Pineapple · Passion Fruit',
    price: 599,
    flavor: 'tropical',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Citrus Rush',
    image: '/placeholder.png',
    description:
      'A zesty fusion of blood orange, grapefruit, and yuzu that energizes your morning. High in vitamin C with a bright, clean finish that wakes up every sense.',
    shortDescription: 'Blood Orange · Grapefruit · Yuzu',
    price: 599,
    flavor: 'citrus',
    badge: 'New',
  },
  {
    id: 3,
    name: 'Berry Bliss',
    image: '/placeholder.png',
    description:
      'A deep, rich blend of wild blueberries, blackcurrant, and açaí. Loaded with antioxidants and natural polyphenols for recovery and radiance.',
    shortDescription: 'Blueberry · Blackcurrant · Açaí',
    price: 649,
    flavor: 'berry',
  },
]

export default products
