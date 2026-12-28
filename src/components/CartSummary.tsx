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
      <Link to="/cart" className="cart-link" aria-label={`Cart: ${count} · ${totalLabels[status]}`}>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 7h12l1 13H5L6 7zM9 10V6a3 3 0 0 1 6 0v4" />
        </svg>
        <span className="visually-hidden">Cart: </span>
        <span className="cart-count">{count}</span>
        <span className="visually-hidden"> · </span>
        <span>{totalLabels[status]}</span>
      </Link>
      {status === 'error' && (
        <button type="button" aria-label="Retry loading prices" onClick={() => void loadProducts()}>
          Retry
        </button>
      )}
    </div>
  );
}
