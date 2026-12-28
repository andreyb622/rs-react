import { LoadStatus } from '../components/LoadStatus.tsx';
import { ProductCard } from '../components/ProductCard.tsx';
import { useProductsStore } from '../store/productsStore.ts';

export function ProductsPage() {
  const products = useProductsStore((state) => state.products);
  const status = useProductsStore((state) => state.status);

  return (
    <>
      <h1>Products</h1>
      {status === 'success' ? (
        <ul className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      ) : (
        <LoadStatus />
      )}
    </>
  );
}
