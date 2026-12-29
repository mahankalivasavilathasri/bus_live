import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Navigation2, MoreVertical, X, Bus as BusIcon } from 'lucide-react';
import { Bus, Location } from '../types';
import BusMap from './BusMap';
import BusCard from './BusCard';
import { MOCK_ROUTES } from '../constants';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export default function PassengerDashboard() {
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [buses, setBuses] = useState<Bus[]>([]);
  const [selectedBusId, setSelectedBusId] = useState<string | null>(null);
  const [isListExpanded, setIsListExpanded] = useState(false);

  // Default center for Vijayawada (Autonagar area)
  const DEFAULT_LOCATION = { lat: 16.5020, lng: 80.6480 };

  useEffect(() => {
    // Attempt real GPS
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          setUserLocation(DEFAULT_LOCATION);
        }
      );
    } else {
      setUserLocation(DEFAULT_LOCATION);
    }
  }, []);

  // Sync with Firestore
  useEffect(() => {
    const q = query(collection(db, 'buses'), where('status', '==', 'online'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const busesList = snapshot.docs.map(doc => doc.data() as Bus);
      setBuses(busesList);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'buses');
    });

    return () => unsubscribe();
  }, []);

  // Add dummy buses matching new route IDs for immediate preview
  useEffect(() => {
    if (buses.length === 0) {
      const dummyBuses: Bus[] = [
        {
          busId: 'b1',
          busNumber: '5SG',
          driverId: 'd1',
          routeId: 'r1',
          currentLocation: { lat: 16.4955, lng: 80.6780 },
          status: 'online',
          occupancy: 'moderate',
          lastUpdated: new Date().toISOString(),
          eta: '3m',
          delay: 2
        },
        {
          busId: 'b2',
          busNumber: '333',
          driverId: 'd2',
          routeId: 'r3',
          currentLocation: { lat: 16.5020, lng: 80.6480 },
          status: 'online',
          occupancy: 'empty',
          lastUpdated: new Date().toISOString(),
          eta: '8m',
          delay: 0
        },
      ];
      setBuses(dummyBuses);
    }
  }, [buses.length]);

  return (
    <div className="relative h-full w-full bg-slate-100 overflow-hidden">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 z-[500] pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto">
          <div className="bg-white rounded-2xl shadow-soft p-2 flex items-center space-x-2 border border-slate-100">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white shrink-0">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            </div>
            <div className="flex-1">
              <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-wider">
                <Navigation2 size={10} className="mr-1" /> 
                Current Location
              </div>
              <p className="text-sm font-bold text-slate-800 line-clamp-1">
                {userLocation ? 'Tracking Live Location...' : 'Detecting GPS...'}
              </p>
            </div>
            <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-brand-primary transition-colors">
              <Search size={20} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-brand-primary transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Map View */}
      <div className="absolute inset-0">
        <BusMap 
          buses={buses} 
          userLocation={userLocation} 
          selectedBusId={selectedBusId}
          onBusSelect={(id) => {
            setSelectedBusId(id);
            setIsListExpanded(true);
          }}
        />
      </div>

      {/* Re-center Button */}
      <div className="absolute bottom-60 right-4 z-[500]">
        <button 
          onClick={() => {
            if ("geolocation" in navigator) {
              navigator.geolocation.getCurrentPosition((pos) => {
                setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
              });
            }
          }}
          className="w-12 h-12 bg-white rounded-2xl shadow-soft flex items-center justify-center text-slate-600 border border-slate-100 active:scale-95"
        >
          <Navigation2 size={24} />
        </button>
      </div>

      {/* Sliding Sheet for Nearby Buses */}
      <div 
        className={`absolute bottom-20 left-0 right-0 z-[500] bg-white rounded-t-[32px] shadow-2xl transition-all duration-500 ease-out flex flex-col ${
          isListExpanded ? 'h-[75vh]' : 'h-[30vh]'
        }`}
      >
        {/* Handle */}
        <div 
          className="w-full h-8 flex items-center justify-center cursor-pointer"
          onClick={() => setIsListExpanded(!isListExpanded)}
        >
          <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
        </div>

        <div className="px-6 flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-slate-900">Nearby Buses</h3>
            <p className="text-sm text-slate-500 font-medium">
              {buses.length} {buses.length === 1 ? 'bus' : 'buses'} arriving in nearby stops
            </p>
          </div>
          {isListExpanded && (
            <button 
              onClick={() => setIsListExpanded(false)}
              className="p-2 bg-slate-100 text-slate-400 rounded-full"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-24 hide-scrollbar">
          {buses.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-slate-400">
              <BusIcon size={48} className="mb-4 opacity-20" />
              <p>No buses arriving nearby</p>
            </div>
          ) : (
            <AnimatePresence>
              {buses.map((bus: Bus) => (
                <motion.div key={bus.busId}>
                  <BusCard 
                    bus={bus} 
                    isSelected={selectedBusId === bus.busId}
                    onClick={() => {
                      setSelectedBusId(bus.busId);
                    }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
