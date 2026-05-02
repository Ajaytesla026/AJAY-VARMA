/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NebulaCanvas } from './components/NebulaCanvas';
import { MicroUI } from './components/MicroUI';
import { LaunchScreen } from './components/LaunchScreen';
import { InventionCard } from './components/InventionCard';
import { AudioPlayer } from './components/AudioPlayer';
import { INVENTIONS, Invention } from './constants';
import { getFuturisticNews } from './services/geminiService';

export default function App() {
  const [isLaunched, setIsLaunched] = useState(false);
  const [step, setStep] = useState(0); // 0 to 9 (corresponds to INVENTIONS[0] to INVENTIONS[9] which are 10 down to 1)
  const [news, setNews] = useState<Record<number, string[]>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const currentInvention: Invention = INVENTIONS[step];

  const fetchNewsForStep = useCallback(async (index: number) => {
    const inv = INVENTIONS[index];
    if (!news[inv.id]) {
      const updates = await getFuturisticNews(inv.name, inv.year);
      setNews(prev => ({ ...prev, [inv.id]: updates }));
    }
  }, [news]);

  useEffect(() => {
    if (isLaunched && !isCompleted) {
      fetchNewsForStep(step);
      
      const timer = setTimeout(() => {
        if (step < INVENTIONS.length - 1) {
          setStep(prev => prev + 1);
        } else {
          setIsCompleted(true);
        }
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isLaunched, step, fetchNewsForStep, isCompleted]);

  const handleStart = () => {
    setIsLaunched(true);
  };

  return (
    <main className="relative min-h-screen w-full bg-black overflow-hidden font-sans">
      <AnimatePresence>
        {!isLaunched && (
          <LaunchScreen key="launch" onStart={handleStart} />
        )}
      </AnimatePresence>

      <AudioPlayer isLaunched={isLaunched} />

      {/* Immersive Background Layers */}
      <div className="fixed inset-0 z-0">
        <NebulaCanvas />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentInvention.bgSeed}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <img 
              src={`https://picsum.photos/seed/${currentInvention.bgSeed}/1920/1080`}
              alt="Futuristic Background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
          </motion.div>
        </AnimatePresence>
      </div>

      <MicroUI />

      {/* Main Content */}
      <div className="relative z-10 flex-1 grid grid-cols-12 gap-8 px-12 items-center h-[calc(100vh-180px)]">
        {!isCompleted ? (
          <>
            {/* Huge Countdown Number */}
            <div className="col-span-5 relative flex flex-col items-center lg:items-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentInvention.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="text-[280px] font-black leading-none text-gradient-emerald select-none filter drop-shadow-[0_0_60px_rgba(16,185,129,0.25)]">
                    {currentInvention.id.toString().padStart(2, '0')}
                  </div>
                  <div className="mt-2 font-mono text-sm tracking-[0.3em] text-emerald-500/60 uppercase text-right">
                    Sequence Step_{currentInvention.id.toString().padStart(2, '0')}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Glassmorphism Invention Card */}
            <div className="col-span-7">
              <AnimatePresence mode="wait">
                <InventionCard 
                  key={currentInvention.id} 
                  invention={currentInvention} 
                  news={news[currentInvention.id] || ["Initializing transmission protocols...", "Syncing with Google Global Network...", "Extracting 2026 breakthrough markers..."]}
                />
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="col-span-12 flex justify-center text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-3xl"
            >
              <h2 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tighter">
                THE FUTURE IS <span className="text-emerald-500">READY</span>
              </h2>
              <p className="text-xl text-slate-400 mb-12 uppercase tracking-[0.5em] font-mono">
                Google I/O 2026 Transmission Complete
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-widest text-sm rounded shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all"
              >
                Enter Keynote Experience
              </motion.button>
            </motion.div>
          </div>
        )}
      </div>

      {/* Bottom Interface Bar */}
      <div className="fixed bottom-0 left-0 w-full z-50 p-8 flex items-center gap-12 border-t border-white/5 bg-black/20 backdrop-blur-md">
        <div className="flex-1">
          <div className="h-[2px] w-full bg-slate-800 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-emerald-500 shadow-[0_0_10px_#10b981]"
              initial={{ width: "0%" }}
              animate={{ width: isCompleted ? "100%" : `${((step + 1) / INVENTIONS.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="flex justify-between mt-3 font-mono text-[10px] text-slate-500 tracking-[0.2em] uppercase">
            <span>{isCompleted ? "TRANSMISSION_COMPLETE" : "INITIALIZING_TRANSMISSION"}</span>
            <span className="text-emerald-500">
              {isCompleted ? "10 / 10" : `${(step + 1).toString().padStart(2, '0')} / 10`} CYCLES COMPLETE
            </span>
            <span>ESTIMATED_T-MINUS: {isCompleted ? "00S" : `${(10 - step) * 3}S`}</span>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded border border-white/10 flex items-center justify-center text-slate-400 bg-white/5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </div>
          <button className="px-8 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest rounded transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            Boost Signal
          </button>
        </div>
      </div>
    </main>
  );
}

