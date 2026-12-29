import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Lock, Eye, EyeOff, ArrowLeft, Loader2 } from 'lucide-react';
import { UserProfile } from '../types';

interface PassengerAuthProps {
  onBack: () => void;
  onSuccess: (user: UserProfile) => void;
}

export default function PassengerAuth({ onBack, onSuccess }: PassengerAuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      try {
        const storedUsers = JSON.parse(localStorage.getItem('buslive_users') || '[]');
        
        if (isLogin) {
          const user = storedUsers.find((u: any) => u.email === formData.email && u.password === formData.password && u.role === 'passenger');
          if (user) {
            localStorage.setItem('buslive_current_user', JSON.stringify(user));
            onSuccess(user);
          } else {
            throw new Error("Invalid email or password");
          }
        } else {
          if (formData.password !== formData.confirmPassword) {
            throw new Error("Passwords do not match");
          }
          if (storedUsers.some((u: any) => u.email === formData.email)) {
            throw new Error("User already exists");
          }

          const newUser: UserProfile = {
            uid: `user_${Date.now()}`,
            email: formData.email,
            displayName: formData.fullName,
            role: 'passenger',
            createdAt: new Date().toISOString(),
          };

          storedUsers.push({ ...newUser, password: formData.password });
          localStorage.setItem('buslive_users', JSON.stringify(storedUsers));
          
          // Clear form and switch to login
          setIsLogin(true);
          setFormData({ ...formData, password: '', confirmPassword: '' });
          setError('');
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="p-6">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-400 hover:text-brand-primary transition-colors">
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="px-8 pt-4 pb-20">
        <div className="mb-8">
          <h2 className="text-3xl font-display font-bold text-slate-900">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-slate-500 mt-2">
            {isLogin ? 'Login to track your favorite buses' : 'Join our smart transit network today'}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Full Name"
                required={!isLogin}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                value={formData.fullName}
                onChange={e => setFormData({ ...formData, fullName: e.target.value })}
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-accent transition-all"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              required
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-12 outline-none focus:ring-2 focus:ring-brand-accent transition-all"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {!isLogin && (
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Confirm Password"
                required={!isLogin}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                value={formData.confirmPassword}
                onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
              />
            </div>
          )}

          <motion.button
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center shadow-lg shadow-blue-100 hover:bg-blue-700 transition-colors disabled:opacity-70"
          >
            {loading ? <Loader2 className="animate-spin mr-2" size={20} /> : null}
            {isLogin ? 'Login' : 'Sign Up'}
          </motion.button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-slate-500 font-bold"
          >
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span className="text-brand-primary">
              {isLogin ? 'Sign Up' : 'Login'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
