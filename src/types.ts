export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

export type ProductsStatus = 'idle' | 'loading' | 'success' | 'error';

export type CartItem = {
  id: Product['id'];
  quantity: number;
};

export interface ProductsState {
  products: Product[];
  status: ProductsStatus;
  error: string | null;
  loadProducts: () => Promise<void>;
}

export interface CartState {
  items: CartItem[];
  addItem: (id: Product['id']) => void;
  setQuantity: (id: Product['id'], quantity: number) => void;
  removeItem: (id: Product['id']) => void;
}

export type Theme = 'light' | 'dark';

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}
