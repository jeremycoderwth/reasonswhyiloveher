import { FlipcardInteractive } from "../components/Flipcard";
import { LoveLetter } from "../components/Letter";
import { FloatingPlayer } from "../components/MusicPlayer";
import { reasons } from "../lib/reasons";

export default function App() {
  return (
    <div className="h-screen w-full snap-y snap-mandatory overflow-y-scroll bg-slate-900 text-white scroll-smooth">
      
      {/* Background Music Player */}
      <FloatingPlayer />

      {/* Cinematic Intro Section */}
      <section className="snap-start h-screen w-full flex flex-col items-center justify-center bg-[url('/photos/intro-bg.jpg')] bg-cover bg-center bg-no-repeat relative">
        {/* Dark overlay to make text readable */}
        <div className="absolute inset-0 bg-red-700/60"></div>
        
        <div className="relative z-10 text-center p-6 space-y-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-wider">
            100 Reasons...
          </h1>
          <p className="text-xl md:text-2xl font-light tracking-widest text-gray-300">
            Why I love you.
          </p>
          <div className="animate-bounce pt-10 text-gray-400">
            ↓ Scroll Down
          </div>
        </div>
      </section>

      {/* Interactive Cards Section */}
      <section className="snap-start min-h-screen w-full bg-pink-100 p-8 md:p-16 flex flex-col items-center">
        <h2 className="text-3xl font-serif mb-12 text-red-500">The little things...</h2>
        
        {/* The Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          {reasons.map((reason) => (
            <FlipcardInteractive key={reason.id} data={reason} />
          ))}
        </div>

        <div className="mt-10 px-5">
          <span className="text-rose-600 font-medium">And that's my 100 reasons why I love you...</span>
        </div>
      </section>
      
      {/* Love Letter for Bubby */}
      <LoveLetter />
    </div>
  );
}