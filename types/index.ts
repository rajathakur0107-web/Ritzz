export type Category =
  | "all"
  | "art"
  | "kawaii"
  | "korean"
  | "japanese"
  | "coquette"
  | "academia"
  | "cottage"
  | "coastal"
  | "y2k";

export interface User {
  id: string;
  name: string;
  handle: string;
  avatar_url?: string;
  instagram?: string;
  created_at: string;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  images: string[];
  seller_id: string;
  seller?: User;
  purchase_date: string;
  listed_at: string;
  is_sold: boolean;
  is_fresh: boolean;
  location?: string;
}

export interface Store {
  id: string;
  handle: string;
  name: string;
  bio?: string;
  avatar_url?: string;
  seller_id: string;
  items?: Item[];
}

export interface GiftQuery {
  occasion: string;
  age_group: string;
  interest: string;
  budget: string;
}
