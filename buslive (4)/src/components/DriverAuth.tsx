import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Lock, Eye, EyeOff, ArrowLeft, Bus, MapPin, Loader2 } from 'lucide-react';
import { UserProfile } from '../types';

interface DriverAuthProps {
  onBack: () => void;
  onSuccess: (user: UserProfile) => void;
}

export default function DriverAuth({ onBack, onSuccess }: DriverAuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    driverName: '',
    email: '',
    password: '',
    confirmPassword: '',
    busNumber: '',
    startPoint: '',
    endPoint: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      try {
        const storedUsers = JSON.parse(localStorage.getItem('buslive_users') || '[]');
        
        if (isLogin) {
          const user = storedUsers.find((u: any) => u.email === formData.email && u.password === formData.password && u.role === 'driver');
          if (user) {
            localStorage.setItem('buslive_current_user', JSON.stringify(user));
            onSuccess(user);
          } else {
            throw new Error("Invalid driver credentials");
          }
        } else {
          if (formData.password !== formData.confirmPassword) {
            throw new Error("Passwords do not match");
          }
          if (storedUsers.some((u: any) => u.email === formData.email)) {
            throw new Error("User already exists");
          }

          const newUser: UserProfile = {
            uid: `driver_${Date.now()}`,
            email: formData.email,
            displayName: formData.driverName,
            role: 'driver',
            createdAt: new Date().toISOString(),
            busNumber: formData.busNumber,
            startPoint: formData.startPoint,
            endPoint: formData.endPoint,
          };

          storedUsers.push({ ...newUser, password: formData.password });
          localStorage.setItem('buslive_users', JSON.stringify(storedUsers));
          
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

      <div className="px-8 pt-4 pb-20 overflow-y-auto max-h-[calc(100vh-80px)] hide-scrollbar">
        <div className="mb-8">
          <h2 className="text-3xl font-display font-bold text-slate-900">
            {isLogin ? 'Driver Portal' : 'Register Driver'}
          </h2>
          <p className="text-slate-500 mt-2">
            {isLogin ? 'Login to start broadcasting your live location' : 'Join our fleet and help passengers travel better'}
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
                placeholder="Driver Full Name"
                required={!isLogin}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                value={formData.driverName}
                onChange={e => setFormData({ ...formData, driverName: e.target.value })}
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
            <>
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

              <div className="grid grid-cols-1 gap-4 pt-4 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Bus Information</p>
                
                <div className="relative">
                  <Bus className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    placeholder="Bus Number (e.g., 5SG)"
                    required={!isLogin}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                    value={formData.busNumber}
                    onChange={e => setFormData({ ...formData, busNumber: e.target.value })}
                  />
                </div>

                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    placeholder="Starting Point"
                    required={!isLogin}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                    value={formData.startPoint}
                    onChange={e => setFormData({ ...formData, startPoint: e.target.value })}
                  />
                </div>

                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    placeholder="Ending Point"
                    required={!isLogin}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                    value={formData.endPoint}
                    onChange={e => setFormData({ ...formData, endPoint: e.target.value })}
                  />
                </div>
              </div>
            </>
          )}

          <motion.button
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center shadow-lg shadow-slate-100 hover:bg-black transition-colors disabled:opacity-70"
          >
            {loading ? <Loader2 className="animate-spin mr-2" size={20} /> : null}
            {isLogin ? 'Login' : 'Complete Registration'}
          </motion.button>
        </form>

        <div className="mt-8 text-center pb-8">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-slate-500 font-bold"
          >
            {isLogin ? "New fleet driver? " : "Already registered? "}
            <span className="text-slate-900 underline underline-offset-4">
              {isLogin ? 'Register now' : 'Sign in'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
