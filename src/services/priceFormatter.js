export const formatPrice = (amount) => {
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
};

export const calculateTax = (amount) => {
  return Math.round(amount * 0.18); // 18% GST
};

export const calculateShipping = (cartTotal) => {
  return cartTotal > 1000 ? 0 : 99;
};

export const calculateTotal = (subtotal, tax, shipping) => {
  return subtotal + tax + shipping;
};

export const generateOrderId = () => {
  return `ORD${Date.now().toString().slice(-8).toUpperCase()}`;
};