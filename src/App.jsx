import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { useAuth } from './hooks/useAuth';
import { useToast } from './hooks/useToast';

function App() {
  const { isLoggedIn } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { toast } = useToast();

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setCurrentPage('product-details');
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  if (!isLoggedIn) {
    return <AuthPage onSuccess={handlePageChange} />;
  }

  return (
    <div className="bg-black min-h-screen text-white relative overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-pink rounded-full mix-blend-screen filter blur-3xl opacity-5"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-cyan rounded-full mix-blend-screen filter blur-3xl opacity-5"></div>
      </div>

      {/* Main Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onPageChange={handlePageChange} />

        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
          {currentPage === 'home' && (
            <HomePage 
              onProductSelect={handleProductSelect}
              onPageChange={handlePageChange}
            />
          )}

          {currentPage === 'product-details' && selectedProduct && (
            <ProductDetailsPage 
              product={selectedProduct}
              onBack={() => setCurrentPage('home')}
            />
          )}

          {currentPage === 'cart' && (
            <CartPage 
              onCheckout={() => setCurrentPage('checkout')}
            />
          )}

          {currentPage === 'checkout' && (
            <CheckoutPage 
              onBack={() => setCurrentPage('cart')}
              onPageChange={handlePageChange}
            />
          )}
        </main>

        <Footer />
      </div>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

export default App;