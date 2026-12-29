import { motion, AnimatePresence } from 'motion/react';
import { Home, Map as MapIcon, RotateCcw, Bell, User as UserIcon } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'map', icon: MapIcon, label: 'Live Map' },
    { id: 'trips', icon: RotateCcw, label: 'Trips' },
    { id: 'notifications', icon: Bell, label: 'Alerts' },
    { id: 'profile', icon: UserIcon, label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-slate-100 flex items-center justify-around px-2 py-3 pb-6 z-[1000]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="relative flex flex-col items-center justify-center w-16"
          >
            <div className={`transition-all duration-300 ${isActive ? 'text-brand-primary -translate-y-1' : 'text-slate-400'}`}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[10px] mt-1 font-semibold transition-all duration-300 ${isActive ? 'text-brand-primary opacity-100' : 'text-slate-400 opacity-0'}`}>
              {tab.label}
            </span>
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute -top-3 w-8 h-1.5 bg-brand-primary rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
