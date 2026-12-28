import { useProductsStore } from '../store/productsStore.ts';

export function LoadStatus() {
  const status = useProductsStore((state) => state.status);
  const error = useProductsStore((state) => state.error);
  const loadProducts = useProductsStore((state) => state.loadProducts);

  if (status !== 'error') {
    return <output>Loading products…</output>;
  }

  return (
    <div role="alert">
      <p>{error}</p>
      <button type="button" onClick={() => void loadProducts()}>
        Retry
      </button>
    </div>
  );
}
