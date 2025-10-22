import React from 'react';
import { Star, ArrowLeft } from 'lucide-react';
import { formatPrice } from '../services/priceFormatter';
import { useCart } from '../hooks/useCart';
import { useToast } from '../hooks/useToast';

export const ProductDetailsPage = ({ product, onBack }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    showToast(`${product.name} added to cart! 🛒`, 'success');
    onBack();
  };

  return (
    <div>
      <button
        onClick={onBack}
        className="text-neon-cyan hover:text-neon-pink font-semibold mb-6 transition flex items-center gap-2 scale-in"
        style={{textShadow: '0 0 5px rgba(0, 255, 255, 0.5)'}}
      >
        <ArrowLeft size={20} /> Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-12 text-center border-2 border-gray-700 scale-in" style={{
          boxShadow: '0 0 30px rgba(255, 20, 147, 0.2)'
        }}>
          <div className="text-9xl">{product.image}</div>
        </div>

        <div className="space-y-4 scale-in" style={{ animationDelay: '0.1s' }}>
          <p className="text-sm font-semibold text-neon-pink uppercase" style={{textShadow: '0 0 5px rgba(255, 20, 147, 0.5)'}}>
            ⭐ {product.category}
          </p>
          <h1 className="text-4xl font-bold text-white">{product.name}</h1>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Star size={24} fill="currentColor" className="text-yellow-400" />
              <span className="text-2xl font-semibold">{product.rating}</span>
              <span className="text-gray-400">({product.reviews} reviews)</span>
            </div>
          </div>

          <p className="text-gray-300 text-lg leading-relaxed">{product.description}</p>

          {product.specifications && (
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h3 className="text-neon-cyan font-bold mb-2">Specifications:</h3>
              <ul className="space-y-1">
                {product.specifications.map((spec, idx) => (
                  <li key={idx} className="text-gray-300 flex items-center gap-2">
                    <span className="text-neon-green">✓</span> {spec}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-6 rounded-lg border-2 border-neon-pink" style={{
            boxShadow: '0 0 20px rgba(255, 20, 147, 0.3)'
          }}>
            <p className="text-5xl font-bold text-neon-pink">{formatPrice(product.price)}</p>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-lg font-bold text-lg hover:from-green-600 hover:to-green-700 transition"
            style={{
              boxShadow: '0 0 30px rgba(34, 197, 94, 0.5)'
            }}
          >
            ✓ Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};