import { useCartStore } from '../store/cartStore.ts';
import type { Product } from '../types.ts';

export function CartRow({ product, quantity }: { product: Product; quantity: number }) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const { id, title } = product;

  return (
    <li className="cart-row">
      <span className="cart-row-title">{title}</span>
      <button
        type="button"
        aria-label={`Decrease quantity of ${title}`}
        onClick={() => setQuantity(id, quantity - 1)}
      >
        −
      </button>
      <output aria-label={`Quantity of ${title}`}>{quantity}</output>
      <button
        type="button"
        aria-label={`Increase quantity of ${title}`}
        onClick={() => setQuantity(id, quantity + 1)}
      >
        +
      </button>
      <button type="button" aria-label={`Remove ${title}`} onClick={() => removeItem(id)}>
        Remove
      </button>
    </li>
  );
}
