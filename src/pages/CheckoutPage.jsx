import { createOrder } from '../services/orderService';
import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { formatPrice, calculateTax, calculateShipping, calculateTotal, generateOrderId } from '../services/priceFormatter';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

export const CheckoutPage = ({ onBack, onPageChange }) => {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const { cart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();

  const tax = calculateTax(totalPrice);
  const shipping = calculateShipping(totalPrice);
  const finalTotal = calculateTotal(totalPrice, tax, shipping);

  const handlePlaceOrder = async () => {
  try {
    const orderData = {
      items: cart.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      totalAmount: finalTotal,
      tax,
      shipping,
      shippingAddress: {
        street: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'United States',
      },
    };

    const result = await createOrder(orderData);

    if (result.success) {
      setOrderId(result.data.orderId);
      setOrderPlaced(true);
    } else {
      alert('Failed to place order: ' + result.error);
    }
  } catch (error) {
    console.error('Error placing order:', error);
    alert('Failed to place order');
  }
};

  const handleContinueShopping = () => {
    clearCart();
    setOrderPlaced(false);
    onPageChange('home');
  };

  if (orderPlaced) {
    return (
      <div className="text-center py-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border-2 border-green-500 scale-in" style={{
        boxShadow: '0 0 50px rgba(34, 197, 94, 0.4)'
      }}>
        <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 pulse-glow">
          <Check className="w-16 h-16 text-white" />
        </div>
        <h2 className="text-5xl font-bold text-white mb-2">Order Placed! ✨</h2>
        <p className="text-xl text-gray-400 mb-8">Thank you for your purchase</p>
        <div className="bg-gray-900 rounded-lg border-2 border-neon-pink p-8 max-w-md mx-auto mb-8">
          <p className="text-3xl font-bold text-neon-cyan mb-4">{orderId}</p>
          <div className="space-y-3 text-left">
            <p className="text-gray-300"><strong className="text-neon-pink">Total:</strong> {formatPrice(finalTotal)}</p>
            <p className="text-gray-300"><strong className="text-neon-pink">Items:</strong> {cart.length}</p>
            <p className="text-gray-300"><strong className="text-neon-pink">Estimated Delivery:</strong> 3-5 business days</p>
            <p className="text-gray-300"><strong className="text-neon-pink">Email Confirmation:</strong> Sent to {user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleContinueShopping}
          className="bg-gradient-to-r from-neon-cyan to-blue-500 text-black px-12 py-3 rounded-lg font-bold hover:from-cyan-500 hover:to-blue-600 transition text-lg"
          style={{
            boxShadow: '0 0 30px rgba(0, 255, 255, 0.6)'
          }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-gray-900 rounded-lg border-2 border-gray-700 p-6 hover:border-neon-cyan transition scale-in" style={{
          boxShadow: '0 0 20px rgba(0, 255, 255, 0.2)'
        }}>
          <h3 className="text-2xl font-bold mb-4 text-neon-cyan">Shipping Address</h3>
          <div className="space-y-3 text-gray-300">
            <p className="text-lg font-semibold text-white">{user?.name}</p>
            <p>{user?.email}</p>
            <p>123 Main Street</p>
            <p>New York, NY 10001</p>
            <p>United States</p>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg border-2 border-gray-700 p-6 hover:border-neon-pink transition scale-in" style={{
          boxShadow: '0 0 20px rgba(255, 20, 147, 0.2)'
        }}>
          <h3 className="text-2xl font-bold mb-4 text-neon-pink">Payment Method</h3>
          <div className="space-y-3 text-gray-300">
            <p><strong className="text-neon-cyan">Card Type:</strong> Visa</p>
            <p><strong className="text-neon-cyan">Card Number:</strong> **** **** **** 4242</p>
            <p><strong className="text-neon-cyan">Billing Address:</strong> Same as shipping</p>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg border-2 border-gray-700 p-6 hover:border-neon-purple transition scale-in" style={{
          boxShadow: '0 0 20px rgba(157, 0, 255, 0.2)'
        }}>
          <h3 className="text-2xl font-bold mb-4 text-neon-purple">Order Items</h3>
          <div className="space-y-3">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center pb-3 border-b border-gray-700">
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-gray-400">Qty: {item.quantity}</p>
                </div>
                <span className="font-bold text-neon-cyan">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-6 h-fit sticky top-20 border-2 border-green-500 scale-in" style={{
        boxShadow: '0 0 30px rgba(34, 197, 94, 0.3)'
      }}>
        <h3 className="text-2xl font-bold mb-4 text-green-400">Order Summary</h3>
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-gray-300">
            <span>Subtotal:</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className="flex justify-between text-gray-300">
            <span>Shipping:</span>
            <span>{formatPrice(shipping)}</span>
          </div>
          <div className="flex justify-between text-gray-300">
            <span>Tax (18%):</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="border-t border-gray-700 pt-3 flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span className="text-transparent bg-gradient-to-r from-neon-pink to-neon-cyan bg-clip-text">
              {formatPrice(finalTotal)}
            </span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="flex-1 bg-gray-800 text-white border-2 border-gray-600 py-3 rounded-lg font-bold hover:border-gray-500 transition"
          >
            Back
          </button>
          <button
            onClick={handlePlaceOrder}
            className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition"
            style={{
              boxShadow: '0 0 20px rgba(34, 197, 94, 0.6)'
            }}
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};