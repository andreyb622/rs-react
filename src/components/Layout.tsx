import { useEffect } from 'react';
import { NavLink, Outlet } from 'react-router';
import { useProductsStore } from '../store/productsStore.ts';
import { CartSummary } from './CartSummary.tsx';
import { ThemeToggle } from './ThemeToggle.tsx';

export function Layout() {
  const loadProducts = useProductsStore((state) => state.loadProducts);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <strong className="brand">
            <span className="brand-mark" aria-hidden="true">
              M
            </span>
            <span className="brand-name">Mini-shop</span>
          </strong>
          <nav>
            <NavLink to="/">Products</NavLink>
          </nav>
          <CartSummary />
          <ThemeToggle />
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
