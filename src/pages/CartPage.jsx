import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { CartItem } from '../components/CartItem';
import { formatPrice, calculateTax, calculateShipping, calculateTotal } from '../services/priceFormatter';
import { useCart } from '../hooks/useCart';

export const CartPage = ({ onCheckout }) => {
  const { cart, totalPrice } = useCart();

  const tax = calculateTax(totalPrice);
  const shipping = calculateShipping(totalPrice);
  const finalTotal = calculateTotal(totalPrice, tax, shipping);

  return (
    <div>
      <h2 className="text-4xl font-bold mb-6 text-transparent bg-gradient-to-r from-neon-pink to-neon-cyan bg-clip-text">
        Shopping Cart
      </h2>

      {cart.length === 0 ? (
        <div className="text-center py-12 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border-2 border-gray-700 scale-in">
          <ShoppingCart className="w-20 h-20 text-gray-500 mx-auto mb-4" />
          <p className="text-2xl text-gray-400 font-semibold">Your cart is empty</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 bg-neon-cyan text-black px-8 py-3 rounded-lg hover:bg-neon-pink transition font-bold"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="bg-gray-900 rounded-lg p-6 h-fit sticky top-20 border-2 border-neon-cyan scale-in" style={{
            boxShadow: '0 0 30px rgba(0, 255, 255, 0.3)'
          }}>
            <h3 className="text-2xl font-bold mb-4 text-neon-cyan">Order Summary</h3>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal:</span>
                <span className="text-neon-pink font-bold">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Shipping:</span>
                <span className={shipping === 0 ? 'text-green-400 font-bold' : 'text-neon-pink font-bold'}>
                  {formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Tax (18% GST):</span>
                <span className="text-neon-pink font-bold">{formatPrice(tax)}</span>
              </div>
              <div className="border-t border-gray-700 pt-3 flex justify-between font-bold text-lg">
                <span className="text-neon-cyan">Total:</span>
                <span className="text-transparent bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text">
                  {formatPrice(finalTotal)}
                </span>
              </div>
            </div>
            {totalPrice > 1000 && (
              <p className="text-green-400 text-sm font-semibold mb-4" style={{textShadow: '0 0 10px rgba(34, 197, 94, 0.8)'}}>
                ✓ Free shipping on orders over ₹1000!
              </p>
            )}
            <button
              onClick={onCheckout}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition mb-2"
              style={{
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.6)'
              }}
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};