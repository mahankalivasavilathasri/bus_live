import { motion } from 'motion/react';
import { Bus as BusIcon, Users, Clock, AlertCircle } from 'lucide-react';
import { Bus, Route } from '../types';
import { MOCK_ROUTES } from '../constants';

interface BusCardProps {
  bus: Bus;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function BusCard({ bus, isSelected, onClick }: BusCardProps) {
  const route = MOCK_ROUTES.find(r => r.routeId === bus.routeId);
  const occupancyColor = {
    empty: 'bg-green-100 text-green-700',
    moderate: 'bg-orange-100 text-orange-700',
    full: 'bg-red-100 text-red-700',
  }[bus.occupancy];

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`p-4 rounded-2xl border transition-all cursor-pointer mb-3 ${
        isSelected 
          ? 'bg-blue-50 border-brand-primary shadow-md' 
          : 'bg-white border-slate-100 shadow-soft hover:border-slate-200'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center">
          <div 
            className="p-3 rounded-xl mr-4"
            style={{ backgroundColor: `${route?.color}15`, color: route?.color }}
          >
            <BusIcon size={24} />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-lg">
              Bus {bus.busNumber}
              {bus.delay > 0 && (
                <span className="ml-2 text-xs font-medium text-red-500 bg-red-50 px-2 py-0.5 rounded-full border border-red-100 inline-flex items-center">
                  <AlertCircle size={10} className="mr-1" />
                  +{bus.delay}m delay
                </span>
              )}
            </h4>
            <p className="text-sm text-slate-500 font-medium">{route?.name}</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xl font-display font-bold text-brand-primary">
            {bus.eta}
          </span>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Arrival</p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
        <div className="flex gap-4">
          <div className="flex items-center text-xs text-slate-500 font-medium">
            <Clock size={14} className="mr-1 text-slate-400" />
            3 stops left
          </div>
          <div className={`flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight ${occupancyColor}`}>
            <Users size={12} className="mr-1" />
            {bus.occupancy}
          </div>
        </div>
        <div className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
          {bus.status.toUpperCase()}
        </div>
      </div>
    </motion.div>
  );
}
