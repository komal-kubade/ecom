import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { Toast } from '../components/Toast';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const AuthPage = ({ onSuccess }) => {
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const { login, register, loading } = useAuth();
  const { toast, showToast } = useToast();

  const handleLogin = async () => {
    if (!email || !password) {
      showToast('Please fill all fields', 'error');
      return;
    }
    const result = await login(email, password);
    if (result.success) {
      showToast('Welcome back! 🎉', 'success');
      setEmail('');
      setPassword('');
      onSuccess('home');
    } else {
      showToast(result.error, 'error');
    }
  };

  const handleRegister = async () => {
    if (!email || !password || !name) {
      showToast('Please fill all fields', 'error');
      return;
    }
    const result = await register(name, email, password);
    if (result.success) {
      showToast('Account created successfully! 🎉', 'success');
      setEmail('');
      setPassword('');
      setName('');
      onSuccess('home');
    } else {
      showToast(result.error, 'error');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-4 relative overflow-hidden">
      <style>{`
        @keyframes glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        .glow-circle {
          animation: glow 3s ease-in-out infinite;
        }
      `}</style>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-neon-pink rounded-full mix-blend-screen filter blur-3xl opacity-20 glow-circle"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-neon-cyan rounded-full mix-blend-screen filter blur-3xl opacity-20 glow-circle"></div>
      </div>

      <div className="relative z-10 bg-gray-900 border-2 border-neon-pink rounded-2xl shadow-2xl p-8 w-full max-w-md scale-in" style={{
        boxShadow: '0 0 40px rgba(255, 20, 147, 0.5), 0 0 80px rgba(0, 255, 255, 0.3)'
      }}>
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black text-transparent bg-gradient-to-r from-neon-pink via-neon-cyan to-neon-purple bg-clip-text mb-2">
            ShopHub
          </h1>
          <p className="text-neon-cyan font-semibold glow-text">⚡ Next-Gen Shopping</p>
        </div>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setAuthMode('login')}
            className={`flex-1 py-3 rounded-lg font-bold transition ${
              authMode === 'login'
                ? 'bg-neon-pink text-black'
                : 'bg-gray-800 text-neon-cyan border-2 border-neon-cyan'
            }`}
            style={authMode === 'login' ? {
              boxShadow: '0 0 20px rgba(255, 20, 147, 0.8)'
            } : {}}
          >
            Login
          </button>
          <button
            onClick={() => setAuthMode('register')}
            className={`flex-1 py-3 rounded-lg font-bold transition ${
              authMode === 'register'
                ? 'bg-neon-purple text-white'
                : 'bg-gray-800 text-neon-purple border-2 border-neon-purple'
            }`}
            style={authMode === 'register' ? {
              boxShadow: '0 0 20px rgba(157, 0, 255, 0.8)'
            } : {}}
          >
            Register
          </button>
        </div>

        <div className="space-y-4 mb-6">
          {authMode === 'register' && (
            <div>
              <label className="block text-sm font-bold text-neon-cyan mb-2">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800 border-2 border-neon-cyan rounded-lg focus:outline-none focus:border-neon-pink text-white placeholder-gray-500"
                placeholder="John Doe"
                style={{
                  boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)'
                }}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-neon-cyan mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border-2 border-neon-cyan rounded-lg focus:outline-none focus:border-neon-pink text-white placeholder-gray-500"
              placeholder="you@example.com"
              style={{
                boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)'
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-neon-cyan mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border-2 border-neon-cyan rounded-lg focus:outline-none focus:border-neon-pink text-white placeholder-gray-500"
              placeholder="••••••••"
              style={{
                boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)'
              }}
            />
          </div>

          <button
            onClick={authMode === 'login' ? handleLogin : handleRegister}
            className="w-full bg-gradient-to-r from-neon-pink to-neon-purple text-white py-3 rounded-lg font-bold hover:from-pink-600 hover:to-purple-600 transition disabled:opacity-50"
            style={{
              boxShadow: '0 0 20px rgba(255, 20, 147, 0.8)'
            }}
            disabled={loading}
          >
            {loading ? 'Processing...' : (authMode === 'login' ? 'Login' : 'Create Account')}
          </button>
        </div>

        <p className="text-center text-gray-400 text-sm">
          Demo: Use any email and password
        </p>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};