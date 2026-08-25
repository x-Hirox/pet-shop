export interface Animal {
  id: string;
  name: string;
  description: string;
  priceGEL: number;
  priceUSD: number;
  stock: number;
  isPopular?: boolean;
  imageUrl?: string;
  category?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface AnimalWithCategory {
  id: string;
  animal_id: string;
  category_id: string;
}

export type Currency = "GEL" | "USD";
