import React, { useState, useEffect } from 'react';
import { Search, TrendingUp } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { getProducts, searchProducts } from '../services/productService';
import { useCart } from '../hooks/useCart';
import { useToast } from '../hooks/useToast';

export const HomePage = ({ onProductSelect, onPageChange }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  
  const { addToCart } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    const loadProducts = async () => {
      const data = await getProducts();
      setProducts(data);
      setFilteredProducts(data);
      setLoading(false);
    };
    loadProducts();
  }, []);

  useEffect(() => {
    if (searchTerm.trim()) {
      const results = searchProducts(searchTerm);
      setFilteredProducts(results);
    } else {
      setFilteredProducts(products);
    }
  }, [searchTerm, products]);

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.name} added to cart! 🛒`, 'success');
  };

  return (
    <div>
      <div className="bg-gradient-to-r from-neon-pink to-neon-purple text-white py-12 px-6 rounded-xl mb-8" style={{
        boxShadow: '0 0 40px rgba(255, 20, 147, 0.4)'
      }}>
        <h2 className="text-4xl font-bold mb-2">Welcome to ShopHub ⚡</h2>
        <p className="text-lg opacity-90">Discover amazing products at unbeatable prices</p>
      </div>

      <div className="mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-neon-cyan" size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-800 border-2 border-neon-cyan rounded-lg focus:outline-none focus:border-neon-pink text-white placeholder-gray-500"
            style={{
              boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)'
            }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h3 className="text-3xl font-bold text-transparent bg-gradient-to-r from-neon-pink to-neon-cyan bg-clip-text">
          Featured Products
        </h3>
        <div className="flex items-center gap-2 text-neon-green">
          <TrendingUp size={20} />
          <span className="font-semibold">{filteredProducts.length} available</span>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block w-12 h-12 border-4 border-gray-600 border-t-neon-pink rounded-full animate-spin" style={{
            boxShadow: '0 0 30px rgba(255, 20, 147, 0.8)'
          }}></div>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-gray-900 rounded-lg border-2 border-gray-700">
          <p className="text-2xl text-gray-400 font-semibold">No products found</p>
          <button
            onClick={() => setSearchTerm('')}
            className="mt-4 bg-neon-cyan text-black px-6 py-2 rounded-lg font-bold hover:bg-neon-purple transition"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onView={() => onProductSelect(product)}
              onAdd={() => handleAddToCart(product)}
            />
          ))}
        </div>
      )}
    </div>
  );
};