export type Cuisine = "North Indian" | "South Indian" | "Chinese" | "Italian" | "Pizza" | "Burgers" | "American" | "Biryani" | "Desserts" | "Healthy" | "Street food";

export type CustomizationGroup = {
  id: string;
  name: string;
  required?: boolean;
  options: { id: string; label: string; price: number }[];
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isVeg: boolean;
  bestseller?: boolean;
  spicy?: boolean;
  customizations?: CustomizationGroup[];
};

export type MenuSection = { id: string; name: string; items: MenuItem[] };

export type Restaurant = {
  id: string;
  slug: string;
  name: string;
  descriptor: string;
  cuisines: Cuisine[];
  rating: number;
  reviews: number;
  deliveryMins: number;
  deliveryFee: number;
  minOrder: number;
  priceForTwo: number;
  image: string;
  accent: string;
  offer?: string;
  badge?: string;
  isNew?: boolean;
  menu: MenuSection[];
};

export type CartLine = {
  key: string;
  itemId: string;
  restaurantSlug: string;
  restaurantName: string;
  name: string;
  description: string;
  image: string;
  isVeg: boolean;
  unitPrice: number;
  quantity: number;
  selectedOptions: { label: string; price: number }[];
};

export type PlacedOrder = {
  id: string;
  placedAt: number;
  restaurantName: string;
  amount: number;
  address: string;
  statusStep: number;
};

export type Address = { id: string; label: string; name: string; line1: string; line2: string; phone: string };
export type ProfilePreferences = { orderUpdates: boolean; emailUpdates: boolean; vegOnly: boolean };
