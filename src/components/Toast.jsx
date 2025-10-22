import React from 'react';

export const Toast = ({ message, type }) => {
  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
  const glow = type === 'success' ? 'shadow-neon-green' : 'shadow-red-600';

  return (
    <div
      className={`fixed top-4 right-4 px-6 py-3 rounded-lg font-semibold z-50 slide-in ${bgColor} text-white`}
      style={{
        boxShadow: type === 'success' 
          ? '0 0 20px rgba(57, 255, 20, 0.8)' 
          : '0 0 20px rgba(255, 0, 0, 0.8)'
      }}
    >
      {message}
    </div>
  );
};