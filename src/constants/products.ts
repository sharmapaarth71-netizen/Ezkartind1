export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod_1",
    name: "Organic Bananas",
    price: 40,
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&h=400&fit=crop",
    category: "Produce"
  },
  {
    id: "prod_2",
    name: "Whole Milk 1L",
    price: 60,
    image: "https://images.unsplash.com/photo-1563636619-e9107da5a1bb?w=400&h=400&fit=crop",
    category: "Dairy"
  },
  {
    id: "prod_3",
    name: "Sourdough Bread",
    price: 90,
    image: "https://images.unsplash.com/photo-1585478259715-876a6a81fc08?w=400&h=400&fit=crop",
    category: "Bakery"
  },
  {
    id: "prod_4",
    name: "Avocado (Each)",
    price: 50,
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop",
    category: "Produce"
  },
  {
    id: "prod_5",
    name: "Organic Eggs (12pk)",
    price: 120,
    image: "https://images.unsplash.com/photo-1506721092284-8898144b62bf?w=400&h=400&fit=crop",
    category: "Dairy"
  }
];
