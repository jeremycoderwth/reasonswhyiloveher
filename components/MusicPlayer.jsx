import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { playlist } from '../lib/playlist';

export function FloatingPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const audioRef = useRef(null);

  // Play or pause whenever the state changes
  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch((error) => {
        console.log("Autoplay prevented by browser:", error);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentIndex]);

  // Handle auto-play next song when current song finishes
  const handleSongEnd = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % playlist.length);
  };

  const nextSong = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % playlist.length);
  };

  const currentSong = playlist[currentIndex];

  return (
    // Fixed position ensures it stays on screen while she scrolls
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3">
      
      {/* The invisible audio element */}
      <audio 
        ref={audioRef} 
        src={currentSong.src} 
        onEnded={handleSongEnd}
      />

      {/* Main Player UI */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="flex items-center gap-4 bg-purple-700 backdrop-blur-md border border-blue-50/20 p-3 pr-5 rounded-full shadow-2xl"
      >
        {/* Play/Pause Button */}
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500/80 hover:bg-indigo-500 text-white transition-colors"
        >
          {isPlaying ? (
             // Pause Icon
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            // Play Icon
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>

        {/* Song Info */}
        <div className="flex flex-col gap-2 overflow-hidden min-w-30 max-w-37.5">
          <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">
            Playlist For You
          </span>
          <div className="relative h-5">
            {/* Animate text change when song switches */}
            <AnimatePresence mode="popLayout">
              <motion.span
                key={currentSong.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute text-sm text-white font-medium truncate w-full"
              >
                {currentSong.title}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Skip Button */}
        <button 
          onClick={nextSong}
          className="text-slate-300 hover:text-white transition-colors p-1"
        >
          {/* Skip Icon */}
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
        </button>
      </motion.div>
    </div>
  );
}