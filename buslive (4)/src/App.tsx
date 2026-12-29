import { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import AuthScreen from './components/AuthScreen';
import PassengerDashboard from './components/PassengerDashboard';
import DriverDashboard from './components/DriverDashboard';
import ProfilePage from './components/ProfilePage';
import BottomNav from './components/BottomNav';
import { UserRole, UserProfile } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    // Check localStorage for session
    const savedUser = localStorage.getItem('buslive_current_user');
    if (savedUser) {
      setUserProfile(JSON.parse(savedUser));
    }
    
    // Simulate loading/splash
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleAuthSuccess = (profile: UserProfile) => {
    setUserProfile(profile);
  };

  const handleLogout = () => {
    localStorage.removeItem('buslive_current_user');
    setUserProfile(null);
    setActiveTab('home');
  };

  if (isLoading) {
    return <SplashScreen />;
  }

  const renderContent = () => {
    if (userProfile?.role === 'driver') {
      return <DriverDashboard onLogout={handleLogout} />;
    }

    // Passenger logic
    switch (activeTab) {
      case 'profile':
        return <ProfilePage user={userProfile} onLogout={handleLogout} />;
      case 'home':
      case 'map':
      default:
        return <PassengerDashboard />;
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen bg-white shadow-2xl relative flex flex-col">
      <AnimatePresence mode="wait">
        {!userProfile ? (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1"
          >
            <AuthScreen onSuccess={handleAuthSuccess} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-hidden relative">
              {renderContent()}
            </div>
            
            {userProfile.role === 'passenger' && (
              <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

