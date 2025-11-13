
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CartPage from './pages/CartPage';
import { CartProvider } from './context/CartContext';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage navigateTo={setCurrentPage} />;
      case 'services':
        return <ServicesPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'cart':
        return <CartPage />;
      default:
        return <HomePage navigateTo={setCurrentPage} />;
    }
  };

  return (
    <CartProvider>
      <div className="bg-white text-navy font-sans flex flex-col min-h-screen">
        <Header navigateTo={setCurrentPage} currentPage={currentPage} />
        <main className="flex-grow">{renderPage()}</main>
        <Footer navigateTo={setCurrentPage} />
      </div>
    </CartProvider>
  );
};

export default App;
