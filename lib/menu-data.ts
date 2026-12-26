export const menuCategories = ['Espresso', 'Latte', 'Cappuccino', 'Cold Brew', 'Non-Coffee'] as const

export type MenuCategory = (typeof menuCategories)[number]

export type MenuItem = {
  id: string
  name: string
  category: MenuCategory
  description: string
  price: number
  image: string
  badge?: string
}

export const menuItems: MenuItem[] = [
  {
    id: 'senja-espresso',
    name: 'Senja Espresso',
    category: 'Espresso',
    description: 'Double ristretto with a thick, hazelnut crema. Dark cocoa, palm sugar, a clean finish.',
    price: 26,
    image: '/images/menu-espresso.jpg',
  },
  {
    id: 'affogato-senja',
    name: 'Affogato Senja',
    category: 'Espresso',
    description: 'House vanilla gelato drowned in a fresh double shot, served in a chilled glass.',
    price: 38,
    image: '/images/menu-affogato.jpg',
  },
  {
    id: 'velvet-latte',
    name: 'Velvet Latte',
    category: 'Latte',
    description: 'House blend, silky microfoam and a whisper of caramel. Our everyday classic.',
    price: 34,
    image: '/images/menu-latte.jpg',
  },
  {
    id: 'salted-caramel-latte',
    name: 'Salted Caramel Latte',
    category: 'Latte',
    description: 'Slow-cooked caramel, flaky sea salt and a cloud of whipped cream.',
    price: 38,
    image: '/images/menu-caramel-latte.jpg',
    badge: 'Bestseller',
  },
  {
    id: 'classic-cappuccino',
    name: 'Classic Cappuccino',
    category: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk and airy foam, finished with cocoa dust.',
    price: 32,
    image: '/images/menu-cappuccino.jpg',
  },
  {
    id: 'cinnamon-cappuccino',
    name: 'Cinnamon Cappuccino',
    category: 'Cappuccino',
    description: 'Warm cinnamon folded into velvet foam — a three-sip hug on a rainy afternoon.',
    price: 35,
    image: '/images/menu-cinnamon-cappuccino.jpg',
  },
  {
    id: 'slow-drip-cold-brew',
    name: 'Slow-Drip Cold Brew',
    category: 'Cold Brew',
    description: 'Steeped 18 hours in small batches. Smooth, bright, low acid, zero bitterness.',
    price: 34,
    image: '/images/menu-cold-brew.jpg',
  },
  {
    id: 'coconut-cold-brew',
    name: 'Coconut Cold Brew',
    category: 'Cold Brew',
    description: 'Cold brew swirled with coconut milk and a soft coconut cream cap.',
    price: 38,
    image: '/images/menu-coconut-cold-brew.jpg',
  },
  {
    id: 'ceremonial-matcha-latte',
    name: 'Ceremonial Matcha Latte',
    category: 'Non-Coffee',
    description: 'Uji matcha whisked to order, poured over oat milk and ice.',
    price: 38,
    image: '/images/menu-matcha.jpg',
  },
  {
    id: 'dark-hot-chocolate',
    name: 'Dark Hot Chocolate',
    category: 'Non-Coffee',
    description: '70% cocoa melted into steamed milk, topped with shaved dark chocolate.',
    price: 35,
    image: '/images/menu-hot-chocolate.jpg',
  },
]

export const signatureDrink: MenuItem = {
  id: 'caramel-cloud',
  name: 'Caramel Cloud',
  category: 'Latte',
  description:
    'Iced espresso folded into vanilla milk and house-made caramel, finished with a cloud of salted cream. Only here, only this season.',
  price: 42,
  image: '/images/special-signature.jpg',
  badge: 'Signature',
}

const allMenuItems = [...menuItems, signatureDrink]

export function findMenuItem(id: string) {
  return allMenuItems.find((item) => item.id === id)
}

export function formatPrice(priceInThousands: number) {
  return `Rp ${priceInThousands}K`
}
