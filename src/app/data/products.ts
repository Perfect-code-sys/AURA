export interface Product {
  id: string;
  name: {
    fr: string;
    en: string;
  };
  description: {
    fr: string;
    en: string;
  };
  price: number;
  image: string;
  category: 'men' | 'women' | 'shoes' | 'accessories';
  isNew?: boolean;
  isSale?: boolean;
  salePrice?: number;
  outOfStock?: boolean;
  whatsappNumber?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: {
      fr: 'Veste en Cuir Homme',
      en: 'Men Leather Jacket'
    },
    description: {
      fr: 'Veste en cuir de qualité supérieure, parfaite pour toutes les saisons',
      en: 'Premium quality leather jacket, perfect for all seasons'
    },
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1548883354-caf6b10b1e1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwbWVuJTIwamFja2V0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NzAxOTUwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'men',
    isNew: true
  },
  {
    id: '2',
    name: {
      fr: 'Robe Élégante Femme',
      en: 'Elegant Women Dress'
    },
    description: {
      fr: 'Robe élégante et raffinée pour toutes les occasions spéciales',
      en: 'Elegant and refined dress for all special occasions'
    },
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1768460608433-d3af5148832c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tZW4lMjBkcmVzcyUyMGZhc2hpb258ZW58MXx8fHwxNzcwMTk1MDA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'women',
    isSale: true,
    salePrice: 149.99
  },
  {
    id: '3',
    name: {
      fr: 'Baskets Mode',
      en: 'Fashionable Sneakers'
    },
    description: {
      fr: 'Baskets tendance pour un style urbain décontracté',
      en: 'Trendy sneakers for casual urban style'
    },
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1695459468644-717c8ae17eed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uYWJsZSUyMHNuZWFrZXJzJTIwc2hvZXN8ZW58MXx8fHwxNzcwMTk1MDA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'shoes',
    isNew: true
  },
  {
    id: '4',
    name: {
      fr: 'Sac à Main de Luxe',
      en: 'Luxury Handbag'
    },
    description: {
      fr: 'Sac à main en cuir luxueux avec finitions élégantes',
      en: 'Luxurious leather handbag with elegant finishes'
    },
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1575201046471-082b5c1a1e79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYW5kYmFnJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzcwMTY1OTIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'accessories'
  },
  {
    id: '5',
    name: {
      fr: 'T-Shirt Casual Homme',
      en: 'Men Casual T-Shirt'
    },
    description: {
      fr: 'T-shirt en coton confortable pour un look décontracté',
      en: 'Comfortable cotton t-shirt for a casual look'
    },
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1769164661151-97a337382aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBjYXN1YWwlMjB0c2hpcnR8ZW58MXx8fHwxNzcwMTk1MDA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'men',
    isSale: true,
    salePrice: 29.99
  },
  {
    id: '6',
    name: {
      fr: 'Jean Femme Denim',
      en: 'Women Denim Jeans'
    },
    description: {
      fr: 'Jean en denim de haute qualité, coupe moderne',
      en: 'High quality denim jeans, modern fit'
    },
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1609831190577-04538764f438?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGplYW5zJTIwZGVuaW18ZW58MXx8fHwxNzcwMTY4MTY4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'women'
  },
  {
    id: '7',
    name: {
      fr: 'Bottes en Cuir',
      en: 'Leather Boots'
    },
    description: {
      fr: 'Bottes en cuir véritable, confort et style assurés',
      en: 'Genuine leather boots, comfort and style guaranteed'
    },
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1769038946405-c1f89366a8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYm9vdHMlMjBmYXNoaW9ufGVufDF8fHx8MTc3MDE1NjI1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'shoes',
    isNew: true
  },
  {
    id: '8',
    name: {
      fr: 'Chemisier d\'Été Femme',
      en: 'Women Summer Blouse'
    },
    description: {
      fr: 'Chemisier léger et aéré, parfait pour l\'été',
      en: 'Light and airy blouse, perfect for summer'
    },
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1611235116156-0cbda6649efb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHN1bW1lciUyMGJsb3VzZXxlbnwxfHx8fDE3NzAxOTUwMTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'women'
  },
  {
    id: '9',
    name: {
      fr: 'Chaussures Formelles Homme',
      en: 'Men Formal Shoes'
    },
    description: {
      fr: 'Chaussures élégantes pour occasions professionnelles',
      en: 'Elegant shoes for professional occasions'
    },
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1765871903745-804b6d83324c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBmb3JtYWwlMjBzaG9lc3xlbnwxfHx8fDE3NzAxOTUwMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'shoes'
  },
  {
    id: '10',
    name: {
      fr: 'Lunettes de Soleil',
      en: 'Sunglasses'
    },
    description: {
      fr: 'Lunettes de soleil tendance avec protection UV',
      en: 'Trendy sunglasses with UV protection'
    },
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1766928102358-86e329eef03b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5nbGFzc2VzJTIwYWNjZXNzb3JpZXMlMjBmYXNoaW9ufGVufDF8fHx8MTc3MDE4Nzg2NHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'accessories',
    isSale: true,
    salePrice: 59.99
  },
  {
    id: '11',
    name: {
      fr: 'Sweat à Capuche Homme',
      en: 'Men Hoodie'
    },
    description: {
      fr: 'Sweat confortable pour un style streetwear moderne',
      en: 'Comfortable hoodie for modern streetwear style'
    },
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1563504520138-06ce900dcc10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBob29kaWUlMjBzdHJlZXR3ZWFyfGVufDF8fHx8MTc3MDE5NTAxMnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'men'
  },
  {
    id: '12',
    name: {
      fr: 'Jupe Mode Femme',
      en: 'Women Fashion Skirt'
    },
    description: {
      fr: 'Jupe élégante et polyvalente pour toutes occasions',
      en: 'Elegant and versatile skirt for all occasions'
    },
    price: 74.99,
    image: 'https://images.unsplash.com/photo-1653419403196-ab64c4c740c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHNraXJ0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NzAxODIwMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'women',
    isNew: true
  }
];