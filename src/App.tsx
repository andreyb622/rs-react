import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout.tsx';
import { CartPage } from './pages/CartPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import { ProductsPage } from './pages/ProductsPage.tsx';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ProductsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
