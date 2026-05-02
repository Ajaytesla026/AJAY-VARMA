import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AudioPlayerProps {
  isLaunched: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isLaunched }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [hasError, setHasError] = useState(false);

  // Using a stable public sample audio
  const AUDIO_SRC = "https://actions.google.com/sounds/v1/science_fiction/techno_pulse.ogg";

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
    }
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setHasError(false);
      }).catch(err => {
        console.error("Playback error:", err);
        setHasError(true);
      });
    }
  };

  const handleAudioError = (e: React.SyntheticEvent<HTMLAudioElement, Event>) => {
    console.warn("Audio stream interruption detected.");
    // We don't log the full event object to avoid circular JSON issues in some environments
    if (e.currentTarget.error) {
      console.warn("Code:", e.currentTarget.error.code, "Message:", e.currentTarget.error.message);
    }
  };

  if (!isLaunched) return null;

  return (
    <div className="fixed bottom-24 right-8 z-[60] flex items-center gap-4">
      <audio 
        ref={audioRef} 
        loop 
        onError={handleAudioError}
        preload="auto"
      >
        <source src={AUDIO_SRC} type="audio/ogg" />
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>

      <div className="flex flex-col items-end">
        <span className="text-[10px] font-mono text-emerald-500/40 uppercase tracking-widest mb-1">
          {hasError ? 'Audio_Error' : isPlaying ? 'Audio_Live' : 'Audio_Paused'}
        </span>
        <div className="flex gap-1">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="w-0.5 bg-emerald-500"
              animate={{ height: isPlaying ? [4, 12, 4] : 4 }}
              transition={{ 
                repeat: Infinity, 
                duration: 0.5 + Math.random(), 
                ease: "easeInOut" 
              }}
            />
          ))}
        </div>
      </div>
      
      <motion.button
        onClick={togglePlay}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 rounded-full glass-panel border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)] hover:border-emerald-500/50 transition-colors"
      >
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.div
              key="pause"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
            >
              <Volume2 size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="play"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
            >
              <VolumeX size={20} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};
