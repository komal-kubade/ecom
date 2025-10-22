import React from 'react';
import { useAuth } from '../hooks/useAuth';

export const Footer = () => {
  const { user } = useAuth();

  return (
    <footer className="bg-gray-900 border-t-2 border-neon-pink mt-16 py-8 relative z-10" style={{
      boxShadow: '0 -5px 20px rgba(255, 20, 147, 0.2)'
    }}>
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="mb-2 text-gray-300">&copy; 2024 ShopHub. All rights reserved.</p>
        <p className="text-gray-400">Logged in as: <span className="font-semibold text-neon-cyan" style={{textShadow: '0 0 10px rgba(0, 255, 255, 0.6)'}}>{user?.name}</span></p>
      </div>
    </footer>
  );
};