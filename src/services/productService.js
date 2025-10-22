const API_URL = 'http://localhost:5000/api';

export const getProducts = async () => {
  try {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    // Return empty array if backend not ready
    return [];
  }
};

export const getProductById = (id) => {
  return fetch(`${API_URL}/products/${id}`)
    .then(res => res.json())
    .catch(err => {
      console.error('Error:', err);
      return null;
    });
};

export const searchProducts = async (searchTerm) => {
  try {
    const response = await fetch(`${API_URL}/products/search?q=${searchTerm}`);
    return await response.json();
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
};

export const getProductsByCategory = (category) => {
  return fetch(`${API_URL}/products?category=${category}`)
    .then(res => res.json())
    .catch(err => {
      console.error('Error:', err);
      return [];
    });
};

export const getCategories = async () => {
  try {
    const products = await getProducts();
    return [...new Set(products.map(p => p.category))];
  } catch (error) {
    return [];
  }
};