import React from 'react';

export const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen bg-black">
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      .spinner {
        animation: spin 1s linear infinite;
      }
    `}</style>
    <div
      className="spinner w-16 h-16 border-4 border-gray-600 border-t-neon-pink rounded-full"
      style={{
        boxShadow: '0 0 30px rgba(255, 20, 147, 0.8)'
      }}
    />
  </div>
);