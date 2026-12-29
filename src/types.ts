export type Category = "All" | "Home" | "Tech" | "Lifestyle";

export interface Product {
  id: number;
  name: string;
  category: Exclude<Category, "All">;
  price: number;
  oldPrice?: number;
  rating: number;
  description: string;
  image: string;
  tag?: string;
}