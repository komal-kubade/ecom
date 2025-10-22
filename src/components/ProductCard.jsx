import React from 'react';
import { Star } from 'lucide-react';
import { formatPrice } from '../services/priceFormatter';

export const ProductCard = ({ product, onView, onAdd }) => {
  return (
    <div
      className="group bg-gray-900 rounded-xl overflow-hidden border-2 border-gray-700 transition duration-300 hover:border-neon-pink cursor-pointer hover-neon"
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 20, 147, 0.8), 0 0 60px rgba(0, 255, 255, 0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
        <img
  src={product.image}         // Use the URL from your DB
  alt={product.name}          // Accessibility text
  className="h-full w-full object-cover group-hover:scale-110 transition duration-300"
/>

        {product.inStock && (
          <div className="absolute top-3 right-3 bg-green-500 text-black px-3 py-1 rounded-full text-xs font-bold" style={{
            boxShadow: '0 0 15px rgba(57, 255, 20, 0.8)'
          }}>
            In Stock
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-white mb-1 line-clamp-2 group-hover:text-neon-cyan transition">
          {product.name}
        </h3>
        <p className="text-xs text-gray-400 mb-2">{product.category}</p>
        <div className="flex items-center justify-between mb-3">
          <p className="text-2xl font-bold text-neon-pink">{formatPrice(product.price)}</p>
          <div className="flex items-center gap-1">
            <Star size={16} fill="currentColor" className="text-yellow-400" />
            <span className="text-sm text-gray-300">{product.rating}</span>
          </div>
        </div>
        <p className="text-xs text-gray-500 mb-4">{product.reviews} reviews</p>
        <div className="flex gap-2">
          <button
            onClick={onView}
            className="flex-1 bg-gray-800 text-neon-cyan border-2 border-neon-cyan py-2 rounded-lg hover:bg-neon-cyan hover:text-black transition font-semibold text-sm"
          >
            View
          </button>
          <button
            onClick={onAdd}
            className="flex-1 bg-neon-pink text-black py-2 rounded-lg hover:bg-neon-purple transition font-semibold text-sm"
            style={{
              boxShadow: '0 0 10px rgba(255, 20, 147, 0.6)'
            }}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}; 