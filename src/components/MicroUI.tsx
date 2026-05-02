import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export const MicroUI: React.FC = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 p-8">
      {/* Top Bar */}
      <div className="flex justify-between items-start w-full">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs tracking-widest">
            <motion.span 
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-2 h-2 bg-emerald-500 rounded-full" 
            />
            <span>TRANSMISSION_ACTIVE // SOURCE: GOOGLE_IO_2026</span>
          </div>
          <h2 className="text-2xl font-light tracking-tighter text-slate-400 italic">The Future is Near.</h2>
        </div>

        <div className="text-right font-mono text-[10px] space-y-1 text-slate-500 uppercase tracking-[0.2em]">
          <div>COORDS: {Math.abs(coords.x / 100).toFixed(4)}° N, {Math.abs(coords.y / 100).toFixed(4)}° W</div>
          <div>SIGNAL_STRENGTH: 98.4%</div>
          <div className="text-emerald-400">STATUS: SYNCHRONIZED</div>
        </div>
      </div>

      {/* Decorative Overlays */}
      <div className="absolute inset-0 dot-grid opacity-20" />
    </div>
  );
};
