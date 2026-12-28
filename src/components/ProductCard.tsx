import { useCartStore } from '../store/cartStore.ts';
import type { Product } from '../types.ts';
import { formatPrice } from '../utils/formatPrice.ts';

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <li className="card">
      <img src={product.image} alt="" loading="lazy" />
      <h2>{product.title}</h2>
      <p>{formatPrice(product.price)}</p>
      <button
        type="button"
        aria-label={`Add to cart: ${product.title}`}
        onClick={() => addItem(product.id)}
      >
        Add to cart
      </button>
    </li>
  );
}
