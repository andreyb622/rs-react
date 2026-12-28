import { Link } from 'react-router';
import { useCartStore } from '../store/cartStore.ts';
import { useProductsStore } from '../store/productsStore.ts';
import { formatPrice } from '../utils/formatPrice.ts';
import { getCartTotal } from '../utils/getCartTotal.ts';

export function CartSummary() {
  const items = useCartStore((state) => state.items);
  const products = useProductsStore((state) => state.products);
  const status = useProductsStore((state) => state.status);
  const loadProducts = useProductsStore((state) => state.loadProducts);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalLabels = {
    idle: 'calculating…',
    loading: 'calculating…',
    success: formatPrice(getCartTotal(items, products)),
    error: 'prices unavailable',
  };

  return (
    <div className="cart-summary">
      <Link to="/cart">
        Cart: {count} · {totalLabels[status]}
      </Link>
      {status === 'error' && (
        <button type="button" aria-label="Retry loading prices" onClick={() => void loadProducts()}>
          Retry
        </button>
      )}
    </div>
  );
}
