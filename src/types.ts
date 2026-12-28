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
