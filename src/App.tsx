import React from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutUsPage } from './pages/AboutUsPage';
import { CartBulkOrderPage } from './pages/CartBulkOrderPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ProductsPage } from './pages/ProductsPage';
import { RetailerAccountPage } from './pages/RetailerAccountPage';

const AppShell: React.FC = () => {
  const { route } = useStore();

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductsPage />;
      case 'product-details':
        return <ProductDetailsPage />;
      case 'cart':
        return <CartBulkOrderPage />;
      case 'account':
        return <RetailerAccountPage />;
      case 'about':
        return <AboutUsPage />;
      case 'contact':
        return <ContactUsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-surface font-body">
      <Header />
      <div className="flex-1 flex flex-col">{renderPage()}</div>
      <Footer />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
