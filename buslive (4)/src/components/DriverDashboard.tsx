import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Square, MapPin, Radio, AlertTriangle, Bus as BusIcon, Route as RouteIcon, LogOut } from 'lucide-react';
import { Bus, Location, BusStatus, Occupancy } from '../types';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, setDoc, updateDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { MOCK_ROUTES } from '../constants';

interface DriverDashboardProps {
  onLogout: () => void;
}

export default function DriverDashboard({ onLogout }: DriverDashboardProps) {
  const [isOnline, setIsOnline] = useState(false);
  const [currentBus, setCurrentBus] = useState<Bus | null>(null);
  const [selectedRouteId, setSelectedRouteId] = useState(MOCK_ROUTES[0].routeId);
  const [occupancy, setOccupancy] = useState<Occupancy>('empty');

  // Hardcoded for demo/sim
  const DRIVER_ID = 'driver_123';
  const BUS_ID = 'bus_test_1';

  const handleLogout = async () => {
    if (isOnline || currentBus?.status === 'online') {
      try {
        await updateDoc(doc(db, 'buses', BUS_ID), {
          status: 'offline',
          lastUpdated: new Date().toISOString()
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `buses/${BUS_ID}`);
        return;
      }
    }

    onLogout();
  };

  useEffect(() => {
    // Listen to our specific bus state
    const unsubscribe = onSnapshot(doc(db, 'buses', BUS_ID), (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as Bus;
        setCurrentBus(data);
        setIsOnline(data.status === 'online');
      }
    });

    return () => unsubscribe();
  }, []);

  const handleToggleDuty = async () => {
    try {
      if (!isOnline) {
        // Find selected route
        const route = MOCK_ROUTES.find(r => r.routeId === selectedRouteId);
        const startLoc = route?.polyline[0] || { lat: 16.5020, lng: 80.6480 };

        // Start Trip
        const newBus: Bus = {
          busId: BUS_ID,
          busNumber: route?.name.split(':')[0] || 'LIVE',
          driverId: DRIVER_ID,
          routeId: selectedRouteId,
          currentLocation: startLoc,
          status: 'online',
          occupancy: occupancy,
          lastUpdated: new Date().toISOString(),
          eta: 'Arrival Soon',
          delay: 0
        };
        await setDoc(doc(db, 'buses', BUS_ID), newBus);
        setIsOnline(true);
      } else {
        // End Trip
        await updateDoc(doc(db, 'buses', BUS_ID), {
          status: 'offline',
          lastUpdated: new Date().toISOString()
        });
        setIsOnline(false);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `buses/${BUS_ID}`);
    }
  };

  const updateOccupancy = async (newVal: Occupancy) => {
    setOccupancy(newVal);
    if (isOnline) {
      try {
        await updateDoc(doc(db, 'buses', BUS_ID), { 
          occupancy: newVal,
          lastUpdated: new Date().toISOString()
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `buses/${BUS_ID}`);
      }
    }
  };

  // GPS Simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOnline) {
      interval = setInterval(() => {
        // Randomly nudge the location for demo movement
        if (currentBus) {
          const lat = currentBus.currentLocation.lat + (Math.random() - 0.5) * 0.001;
          const lng = currentBus.currentLocation.lng + (Math.random() - 0.5) * 0.001;
          
          updateDoc(doc(db, 'buses', BUS_ID), {
            currentLocation: { lat, lng },
            lastUpdated: new Date().toISOString()
          }).catch(err => console.error("GPS Sim Error:", err));
        }
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isOnline, currentBus]);

  return (
    <div className="h-full overflow-y-auto bg-slate-50 p-6 pb-32">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">Driver Portal</h2>
          <p className="text-slate-500 font-medium">Manage your active trip</p>
        </div>
        <div className="flex flex-col items-end gap-3">
          <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center ${
            isOnline ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-500'
          }`}>
            <div className={`w-2 h-2 rounded-full mr-2 ${isOnline ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`}></div>
            {isOnline ? 'Online' : 'Offline'}
          </div>
          <button
            onClick={() => void handleLogout()}
            className="flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-600 transition-colors hover:bg-red-100"
          >
            <LogOut size={16} />
            Log Off
          </button>
        </div>
      </header>

      <div className="space-y-6">
        {/* Route Selector (Disabled when online) */}
        <div className={`bg-white p-6 rounded-3xl shadow-soft border border-slate-100 transition-opacity ${isOnline ? 'opacity-60 pointer-events-none' : ''}`}>
          <div className="flex items-center mb-4">
            <RouteIcon className="text-brand-primary mr-3" size={24} />
            <h3 className="font-bold text-slate-800">Route Selection</h3>
          </div>
          <select 
            value={selectedRouteId}
            onChange={(e) => setSelectedRouteId(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium text-slate-700 outline-none focus:ring-2 focus:ring-brand-accent transition-all"
          >
            {MOCK_ROUTES.map(route => (
              <option key={route.routeId} value={route.routeId}>
                {route.name}
              </option>
            ))}
          </select>
        </div>

        {/* Occupancy Control */}
        <div className="bg-white p-6 rounded-3xl shadow-soft border border-slate-100">
          <div className="flex items-center mb-4">
            <Radio className="text-brand-primary mr-3" size={24} />
            <h3 className="font-bold text-slate-800">Bus Occupancy</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {(['empty', 'moderate', 'full'] as Occupancy[]).map((opt) => (
              <button
                key={opt}
                onClick={() => updateOccupancy(opt)}
                className={`py-3 rounded-xl font-bold text-sm capitalize transition-all ${
                  occupancy === opt 
                    ? 'bg-brand-primary text-white shadow-lg' 
                    : 'bg-slate-50 text-slate-400 border border-slate-200'
              }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleToggleDuty}
          className={`w-full py-6 rounded-3xl font-display font-bold text-xl flex items-center justify-center shadow-xl transition-all ${
            isOnline 
              ? 'bg-red-500 text-white shadow-red-200' 
              : 'bg-brand-primary text-white shadow-blue-200'
          }`}
        >
          {isOnline ? (
            <>
              <Square className="mr-3" fill="white" size={24} /> Stop Trip & Go Offline
            </>
          ) : (
            <>
              <Play className="mr-3" fill="white" size={24} /> Start Trip & Go Online
            </>
          )}
        </motion.button>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-3xl shadow-soft border border-slate-100 flex flex-col items-center">
            <MapPin className="text-brand-secondary mb-2" />
            <span className="text-[10px] uppercase font-bold text-slate-400">Current Trip</span>
            <span className="font-bold text-slate-800">3.2 km</span>
          </div>
          <div className="bg-white p-5 rounded-3xl shadow-soft border border-slate-100 flex flex-col items-center">
            <AlertTriangle className="text-orange-400 mb-2" />
            <span className="text-[10px] uppercase font-bold text-slate-400">Emergency</span>
            <span className="font-bold text-slate-800">Alert</span>
          </div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
        <p className="text-xs text-brand-primary font-medium flex items-start">
          <AlertTriangle size={14} className="mr-2 shrink-0 mt-0.5" />
          Background GPS tracking is active while you are online to provide real-time updates to passengers.
        </p>
      </div>
    </div>
  );
}
