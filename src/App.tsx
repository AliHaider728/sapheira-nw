import { useEffect } from 'react';
import { AboutPage } from './components/AboutPage';
import { CartPage } from './components/CartPage';
import { CartToast } from './components/CartToast';
import { CheckoutPage } from './components/CheckoutPage';
import { ContactPage } from './components/ContactPage';
import { HomeStage } from './components/HomeStage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ShopPage } from './components/ShopPage';
import { SiteHeader } from './components/SiteHeader';
import { StoreProvider, useStore } from './context/StoreContext';

function AppShell() {
  const { page } = useStore();

  useEffect(() => {
    const isStage = page === 'home';
    document.documentElement.classList.toggle('stage-mode', isStage);
    document.body.classList.toggle('stage-mode', isStage);
    return () => {
      document.documentElement.classList.remove('stage-mode');
      document.body.classList.remove('stage-mode');
    };
  }, [page]);

  return (
    <>
      <SiteHeader />

      {page === 'home' && <HomeStage />}
      {page === 'shop' && <ShopPage />}
      {page === 'product' && <ProductDetailPage />}
      {page === 'about' && <AboutPage />}
      {page === 'contact' && <ContactPage />}
      {page === 'cart' && <CartPage />}
      {page === 'checkout' && <CheckoutPage />}

      <CartToast />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
