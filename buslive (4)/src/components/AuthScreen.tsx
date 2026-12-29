import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, ShieldCheck as Steering, ArrowRight } from 'lucide-react';
import { UserRole, UserProfile } from '../types';
import PassengerAuth from './PassengerAuth';
import DriverAuth from './DriverAuth';

interface AuthScreenProps {
  onSuccess: (user: UserProfile) => void;
}

export default function AuthScreen({ onSuccess }: AuthScreenProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  if (selectedRole === 'passenger') {
    return <PassengerAuth onBack={() => setSelectedRole(null)} onSuccess={onSuccess} />;
  }

  if (selectedRole === 'driver') {
    return <DriverAuth onBack={() => setSelectedRole(null)} onSuccess={onSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 pb-20">
      <div className="w-full max-w-md text-center">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Welcome to BusLive</h2>
          <p className="text-slate-500">The modern way to track city transit</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          <motion.button
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedRole('passenger')}
            className="group bg-white p-8 rounded-3xl shadow-soft border border-slate-100 flex flex-col items-center text-center transition-all hover:border-brand-secondary"
          >
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-brand-primary mb-4 group-hover:bg-brand-primary group-hover:text-white transition-colors">
              <User size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">I'm a Passenger</h3>
            <p className="text-slate-500 text-sm mt-1 mb-4">Track buses, plan trips, and get ETAs</p>
            <div className="flex items-center text-brand-primary font-bold text-sm">
              Continue <ArrowRight size={16} className="ml-2" />
            </div>
          </motion.button>

          <motion.button
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedRole('driver')}
            className="group bg-white p-8 rounded-3xl shadow-soft border border-slate-100 flex flex-col items-center text-center transition-all hover:border-slate-900"
          >
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-600 mb-4 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Steering size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">I'm a Driver</h3>
            <p className="text-slate-500 text-sm mt-1 mb-4">Start trips and broadcast live location</p>
            <div className="flex items-center text-slate-700 font-bold text-sm">
              Enter Portal <ArrowRight size={16} className="ml-2" />
            </div>
          </motion.button>
        </div>
      </div>
      
      <div className="mt-12 text-center text-slate-400 text-sm">
        <p>BusLive - Professional Transit Network</p>
      </div>
    </div>
  );
}
