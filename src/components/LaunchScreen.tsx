import React from 'react';
import { motion } from 'motion/react';
import { Zap } from 'lucide-react';

interface LaunchScreenProps {
  onStart: () => void;
}

export const LaunchScreen: React.FC<LaunchScreenProps> = ({ onStart }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="mb-8 inline-flex items-center justify-center w-24 h-24 rounded-full border border-emerald-500/30 bg-emerald-500/5 relative">
            <motion.div 
              className="absolute inset-0 rounded-full border border-emerald-500/50"
              animate={{ scale: [1, 1.5], opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
            <Zap className="text-emerald-500" size={40} />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4 font-sans">
          GOOG_IO_<span className="text-emerald-500">2026</span>
        </h1>
        <p className="text-emerald-500/60 font-mono text-sm tracking-[0.3em] uppercase mb-12">
          Initial Transmission Sync Required
        </p>

        <motion.button
          onClick={onStart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-12 py-4 bg-emerald-500 text-black font-bold uppercase tracking-widest text-sm rounded-none overflow-hidden"
        >
          <span className="relative z-10">Initialize Sequence</span>
          <motion.div 
            className="absolute inset-0 bg-white"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
          />
        </motion.button>

        <div className="mt-12 flex justify-center gap-2">
            {[...Array(3)].map((_, i) => (
                <motion.div 
                    key={i}
                    className="w-1 h-1 bg-emerald-500"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                />
            ))}
        </div>
      </motion.div>
    </div>
  );
};
