import { motion } from 'motion/react';
import { BusFront } from 'lucide-react';

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-brand-primary flex flex-col items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-white p-6 rounded-3xl shadow-2xl mb-4"
      >
        <BusFront size={64} className="text-brand-primary" />
      </motion.div>
      
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-4xl font-display font-bold text-white mb-2"
      >
        BusLive
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="text-brand-accent font-medium"
      >
        Real-time local city bus tracking
      </motion.p>
      
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.8, duration: 1, ease: "easeInOut" }}
        className="w-32 h-1 bg-white/30 rounded-full mt-8 overflow-hidden"
      >
        <motion.div
          animate={{ x: [-128, 128] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="w-1/2 h-full bg-white"
        />
      </motion.div>
    </div>
  );
}
