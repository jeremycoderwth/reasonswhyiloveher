import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [hearts, setHearts] = useState([]);

  // Trigger floating hearts on signature click
  const triggerHearts = () => {
    //const rect = e.currentTarget.getBoundingClientRect();
    const newHearts = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 120,
      y: -Math.random() * 80 - 40,
    }));
    setHearts((prev) => [...prev, ...newHearts]);
    setTimeout(() => setHearts([]), 1500);
  };

  return (
    <section className="snap-start min-h-screen w-full bg-rose-500 py-20 px-6 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-125 h-125 bg-rose-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Main Container */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-3xl z-10 flex flex-col items-center"
      >
        <span className="text-slate-100 font-serif italic text-sm tracking-widest uppercase mb-3">
          One last thing...
        </span>

        {/* Sealed Card State */}
        {!isOpen ? (
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsOpen(true)}
            className="w-full max-w-lg cursor-pointer p-8 rounded-3xl bg-rose-50 border border-rose-500/20 backdrop-blur-xl shadow-2xl text-center flex flex-col items-center justify-center group transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-rose-500 border border-rose-500/30 flex items-center justify-center mb-4 group-hover:bg-rose-500/20 transition-all">
              <span className="text-2xl">💌</span>
            </div>
            <h3 className="text-2xl font-serif font-medium text-black mb-2">
              A Letter For You
            </h3>
            <p className="text-slate-500 text-sm">
              Click to open
            </p>
          </motion.div>
        ) : (
          /* Opened Letter State */
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full p-8 md:p-12 rounded-3xl bg-rose-950/20 border border-rose-500/20 backdrop-blur-xl shadow-2xl relative"
          >
            {/* Top Decorative Header */}
            <div className="flex justify-between items-center border-b border-rose-800/20 pb-6 mb-8">
              <span className="font-serif italic text-rose-200 text-lg">My Dearest,</span>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-xs text-slate-300 hover:text-white transition-colors uppercase tracking-wider"
              >
                Close Letter ✕
              </button>
            </div>

            {/* Letter Content */}
            <div className="space-y-6 text-slate-200 text-base md:text-lg leading-relaxed font-light">
              <p>
                <span className="text-4xl font-serif text-rose-400 float-left mr-3 leading-none">H</span>
                appy motmot, bubby! 25th month na natin and recently lang 2nd Anniversary din natin. Sooner magkikita and date na talaga tayo. Una, I am very thankful kasi you still choosing me and patuloy mo pa rin akong minamahal and each day I feel it. Another month again to cherish and i-celebrate with you, sobrang miss na kita and sabik na rin akong mahawakan kamay mo and makita sa personal mga ngiti mo lalo na yung new smile mo hehe
              </p>

              <p>
                Papalapit na rin birthday mo and believe it or not, I&apos;m excited na and sa wakas may makakasama na rin ako sa 21 yrs old phase HAHAHAHAHAHAHHA adulting stage na talaga to. Anyway, wish ko lang naman palagi is more bubby day and pumaldo na ako para mabilhan na kita cravings huhu
              </p>

              <p>
                I can&apos;t survive this life without you and sa pag-uplift mo sa&apos;kin &apos;pag i&apos;m feeling down lalo na lately na marami me problem and thank you kasi gumaan din kahit papano. Sinunod ko rin mga sinabi mo and okay na, I really appreciate it. 
              </p>

              <p>
                Marami man tayo naging tampuhan and naging arguments this past month, nalampasan natin and &apos;di &apos;yun maaayos kung hindi dahil sa communication and cooperation mo as partner sa'kin. Narinig ko rin lahat ng sinabi mo and thoughts mo and aayusin ko, babaguhin ko rin &apos;yon and para hindi na rin kita masaktan ulit.
              </p>

              <p>
                Dami ko pa gustong sabihin pero gusto ko kapag nagkita nalang tayo. Again, HAPPY 25TH MONTHSARY, MY LOVE! i love love you so much MWA! And also don't forget to click my name below for a little surprise hehe
              </p>
            </div>

            {/* Signature Block */}
            <div className="mt-10 pt-6 border-t border-rose-500/20 flex flex-col items-end relative">
              <p className="text-sm text-slate-300 italic">Forever yours,</p>
              
              <motion.button
                onClick={triggerHearts}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-2 text-2xl font-serif italic text-rose-300 flex items-center gap-2 cursor-pointer relative"
              >
                Bubba <span className="text-rose-500 text-xl">❤️</span>
              </motion.button>

              {/* Floating Hearts Animation Burst */}
              <AnimatePresence>
                {hearts.map((h) => (
                  <motion.span
                    key={h.id}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.8 }}
                    animate={{ opacity: 0, x: h.x, y: h.y, scale: 1.4 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="absolute right-6 bottom-4 pointer-events-none text-rose-400 text-lg"
                  >
                    ❤️
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}