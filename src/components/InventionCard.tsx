import React from 'react';
import { motion } from 'motion/react';
import { Invention } from '../constants';

interface InventionCardProps {
  invention: Invention;
  news: string[];
}

export const InventionCard: React.FC<InventionCardProps> = ({ invention, news }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -20, opacity: 0 }}
      className="w-full"
    >
      <div className="glass-panel rounded-2xl p-10 relative overflow-hidden shadow-2xl">
        {/* Abstract Background Icon Overlay */}
        <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
          <svg width="180" height="180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        
        <div className="relative z-10">
          <div className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-emerald-400 text-[10px] uppercase font-bold tracking-[0.2em] mb-6">
            Invention Highlight // {invention.year}
          </div>
          
          <h1 className="text-5xl font-bold mb-4 tracking-tight text-white">{invention.name}</h1>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-lg">
            {invention.description}
          </p>

          <div className="space-y-6 border-t border-white/5 pt-8">
            {news.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex gap-4"
              >
                <div 
                  className="w-1 h-10 transition-colors duration-1000" 
                  style={{ backgroundColor: `${invention.themeColor}${index === 0 ? '' : '66'}`, opacity: 1 - (index * 0.3) }} 
                />
                <div className="flex-1">
                  <p className="text-[10px] font-mono text-emerald-400/60 uppercase mb-1 tracking-widest">
                    SYSTEM_UPDATE_0{index + 1}
                  </p>
                  <p className="text-sm text-slate-200 font-light leading-snug">
                    {item}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
