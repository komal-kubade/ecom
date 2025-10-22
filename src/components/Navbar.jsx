import React, { useState } from 'react';
import { ShoppingCart, LogOut, Menu, X, Zap } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';

export const Navbar = ({ onPageChange }) => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    onPageChange('auth');
  };

  return (
    <nav className="bg-gray-900 border-b-2 border-neon-pink sticky top-0 z-40 backdrop-blur-sm bg-opacity-80" style={{
      boxShadow: '0 0 20px rgba(255, 20, 147, 0.3)'
    }}>
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="text-yellow-400 float-animation" size={28} />
          <h1 className="text-3xl font-black text-transparent bg-gradient-to-r from-neon-pink to-neon-cyan bg-clip-text">
            ShopHub
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => onPageChange('home')}
            className="text-neon-cyan hover:text-neon-pink transition font-semibold"
            style={{textShadow: '0 0 5px rgba(0, 255, 255, 0.5)'}}
          >
            Home
          </button>
          <button 
            onClick={() => onPageChange('home')}
            className="text-neon-cyan hover:text-neon-pink transition font-semibold"
            style={{textShadow: '0 0 5px rgba(0, 255, 255, 0.5)'}}
          >
            Products
          </button>
          <button
            onClick={() => onPageChange('cart')}
            className="relative text-neon-cyan hover:text-neon-pink transition"
          >
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-neon-pink text-black text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold animate-pulse" style={{
                boxShadow: '0 0 10px rgba(255, 20, 147, 0.8)'
              }}>
                {totalItems}
              </span>
            )}
          </button>
          <button 
            onClick={handleLogout}
            className="text-neon-pink hover:text-neon-purple transition flex items-center gap-2 font-bold"
            style={{textShadow: '0 0 5px rgba(255, 20, 147, 0.5)'}}
          >
            <LogOut size={20} /> Logout
          </button>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <button onClick={() => onPageChange('cart')} className="relative text-neon-cyan">
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-neon-pink text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-neon-cyan">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neon-pink bg-gray-900 px-4 py-3 space-y-2">
          <button onClick={() => { onPageChange('home'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 hover:text-neon-pink text-neon-cyan rounded transition">Home</button>
          <button onClick={() => { onPageChange('cart'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 hover:text-neon-pink text-neon-cyan rounded transition">Cart</button>
          <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-neon-pink hover:text-neon-purple rounded transition">Logout</button>
        </div>
      )}
    </nav>
  );
};