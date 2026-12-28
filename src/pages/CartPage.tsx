import { Link } from 'react-router';
import { CartRow } from '../components/CartRow.tsx';
import { LoadStatus } from '../components/LoadStatus.tsx';
import { useCartStore } from '../store/cartStore.ts';
import { useProductsStore } from '../store/productsStore.ts';

function CartContent() {
  const items = useCartStore((state) => state.items);
  const products = useProductsStore((state) => state.products);
  const status = useProductsStore((state) => state.status);

  if (items.length === 0) {
    return (
      <p>
        Your cart is empty. <Link to="/">Go to products</Link>
      </p>
    );
  }

  if (status !== 'success') {
    return <LoadStatus />;
  }

  return (
    <ul className="cart-list">
      {items.map(({ id, quantity }) => {
        const product = products.find((candidate) => candidate.id === id);
        return product && <CartRow key={id} product={product} quantity={quantity} />;
      })}
    </ul>
  );
}

export function CartPage() {
  return (
    <>
      <h1>Cart</h1>
      <CartContent />
    </>
  );
}
