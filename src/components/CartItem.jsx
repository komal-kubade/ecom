import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { formatPrice } from '../services/priceFormatter';
import { useCart } from '../hooks/useCart';

export const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="bg-gray-900 rounded-lg border-2 border-gray-700 p-6 flex gap-4 hover:border-neon-pink transition" style={{
      boxShadow: '0 0 15px rgba(255, 20, 147, 0.2)'
    }}>
      <div className="text-6xl">{item.image}</div>
      <div className="flex-1">
        <h3 className="font-bold text-lg text-white">{item.name}</h3>
        <p className="text-neon-pink font-bold text-lg">{formatPrice(item.price)}</p>
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-2 bg-gray-800 rounded-lg p-2 border border-gray-700">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="p-1 hover:bg-gray-700 rounded text-neon-cyan"
            >
              <Minus size={18} />
            </button>
            <span className="font-semibold w-8 text-center">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="p-1 hover:bg-gray-700 rounded text-neon-cyan"
            >
              <Plus size={18} />
            </button>
          </div>
          <span className="font-bold text-lg text-neon-cyan">{formatPrice(item.price * item.quantity)}</span>
        </div>
      </div>
      <button
        onClick={() => removeFromCart(item.id)}
        className="text-neon-pink hover:text-neon-purple self-start transition"
      >
        <Trash2 size={24} />
      </button>
    </div>
  );
};