export type Collection = {
  title: string;
  description: string;
  image: string;
};

export type Product = {
  id: number;
  name: string;
  category: "Chains" | "Bracelets" | "Earrings" | "Rings" | "Payal" | "Toe Rings" | "Waist Bands";
  price: string;
  image: string;
};

export const navigationItems = ["Collections", "Bridal", "Daily Wear", "Contact"] as const;

export const navigationHrefs: Record<(typeof navigationItems)[number], string> = {
  Collections: "#collections",
  Bridal: "#bridal",
  "Daily Wear": "#daily-wear",
  Contact: "#contact",
};

export const collections: Collection[] = [
  {
    title: "Bridal Gold",
    description: "Traditional wedding jewelry crafted for timeless celebrations.",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Modern Silver",
    description: "Minimal silver jewelry designed for everyday and office wear.",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Heritage Classics",
    description: "Indian craftsmanship inspired by tradition and family legacy.",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
  },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Royal Gold Chain",
    category: "Chains",
    price: "₹42,000",
    image:
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    name: "Classic Silver Payal",
    category: "Payal",
    price: "₹8,500",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Temple Bridal Earrings",
    category: "Earrings",
    price: "₹36,000",
    image:
      "https://images.unsplash.com/photo-1635767798638-3665d1b39de5?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    name: "Traditional Gold Kada",
    category: "Bracelets",
    price: "₹58,000",
    image:
      "https://images.unsplash.com/photo-1620656798579-1984d9e87df6?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 5,
    name: "Minimal Toe Rings",
    category: "Toe Rings",
    price: "₹3,200",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 6,
    name: "Office Wear Bracelet",
    category: "Bracelets",
    price: "₹12,500",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 7,
    name: "Wedding Waist Band",
    category: "Waist Bands",
    price: "₹72,000",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 8,
    name: "Classic Gold Ring",
    category: "Rings",
    price: "₹24,000",
    image:
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=700&q=85",
  },
];

export const testimonials = [
  {
    quote: "Rajat Jewellers has been our family choice for wedding jewelry and everyday gold for years.",
    author: "Meera S.",
  },
  {
    quote: "Their silver pieces are elegant enough for office wear and still feel beautifully traditional.",
    author: "Ananya K.",
  },
];

export const productCategories = [
  "All",
  "Chains",
  "Bracelets",
  "Earrings",
  "Rings",
  "Payal",
  "Toe Rings",
  "Waist Bands",
] as const;
