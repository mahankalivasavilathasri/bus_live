import { motion } from 'motion/react';
import { User, Mail, Shield, LogOut, Edit2, History, Lock, ChevronRight, Bus } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfilePageProps {
  user: UserProfile | null;
  onLogout: () => void;
}

export default function ProfilePage({ user, onLogout }: ProfilePageProps) {
  if (!user) return null;

  const menuItems = [
    { icon: Edit2, label: 'Edit Profile', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: History, label: 'Trip History', color: 'text-purple-500', bg: 'bg-purple-50' },
    { icon: Lock, label: 'Change Password', color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-slate-50 p-6 pb-32">
      <header className="mb-8">
        <h2 className="text-2xl font-display font-bold text-slate-900">My Profile</h2>
      </header>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl p-6 shadow-soft border border-slate-100 flex flex-col items-center mb-8">
        <div className="relative mb-4">
          {user.photoURL ? (
            <img src={user.photoURL} alt={user.displayName} className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md" />
          ) : (
            <div className="w-24 h-24 rounded-full bg-brand-primary flex items-center justify-center text-white border-4 border-white shadow-md">
              <User size={48} />
            </div>
          )}
          <div className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md text-brand-primary cursor-pointer border border-slate-100">
            <Edit2 size={16} />
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-slate-800">{user.displayName || 'Unnamed User'}</h3>
        <p className="text-slate-500 font-medium mb-4">{user.email}</p>
        
        <div className="flex gap-2">
          <div className="flex items-center px-4 py-1.5 bg-slate-100 rounded-full text-xs font-bold text-slate-600 uppercase tracking-wider">
            <Shield size={14} className="mr-2" />
            {user.role}
          </div>
          {user.role === 'driver' && user.busNumber && (
            <div className="flex items-center px-4 py-1.5 bg-blue-50 rounded-full text-xs font-bold text-brand-primary uppercase tracking-wider">
              <Bus size={14} className="mr-2" />
              Bus {user.busNumber}
            </div>
          )}
        </div>
      </div>

      {/* Menu Section */}
      <div className="space-y-4">
        {menuItems.map((item, idx) => (
          <motion.button
            key={idx}
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white p-4 rounded-2xl flex items-center justify-between border border-transparent hover:border-slate-100 shadow-sm transition-all"
          >
            <div className="flex items-center">
              <div className={`w-10 h-10 ${item.bg} ${item.color} rounded-xl flex items-center justify-center mr-4`}>
                <item.icon size={20} />
              </div>
              <span className="font-bold text-slate-700">{item.label}</span>
            </div>
            <ChevronRight size={20} className="text-slate-300" />
          </motion.button>
        ))}

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onLogout}
          className="w-full bg-red-50 p-4 rounded-2xl flex items-center border border-red-100 text-red-600 font-bold transition-all hover:bg-red-100"
        >
          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center mr-4">
            <LogOut size={20} />
          </div>
          Log Off
        </motion.button>
      </div>

      <div className="mt-12 text-center">
        <p className="text-slate-400 text-xs font-medium">BusLive v2.0.0</p>
        <p className="text-slate-300 text-[10px] mt-1">Professional Smart City Transit System</p>
      </div>
    </div>
  );
}
