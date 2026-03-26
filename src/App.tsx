/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-vt selection:bg-[#FF00FF] selection:text-black overflow-hidden relative">
      <div className="static-noise"></div>
      <div className="scanline"></div>

      {/* Header */}
      <header className="relative z-10 w-full p-4 border-b-4 border-[#00FFFF] bg-black flex justify-between items-center">
        <div className="glitch-wrapper">
          <h1 className="text-2xl md:text-4xl font-pixel uppercase text-white glitch" data-text="SYS.OP.TERMINAL">
            SYS.OP.TERMINAL
          </h1>
        </div>
        <div className="text-[#FF00FF] font-vt text-2xl animate-pulse hidden md:block">
          [STATUS: ONLINE]
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 md:p-8 gap-8 w-full max-w-5xl mx-auto">
        <div className="w-full flex-1 flex items-center justify-center min-h-[400px] border-2 border-[#FF00FF] p-1 bg-[#00FFFF]/5 relative tear-effect">
          <div className="absolute top-0 left-0 bg-[#FF00FF] text-black px-2 py-1 text-xs md:text-sm font-pixel">MODULE: SNAKE_PROTOCOL</div>
          <SnakeGame />
        </div>
        
        <div className="w-full mt-auto border-2 border-[#00FFFF] p-1 bg-[#FF00FF]/5 relative">
          <div className="absolute top-0 right-0 bg-[#00FFFF] text-black px-2 py-1 text-xs md:text-sm font-pixel">MODULE: AUDIO_STREAM</div>
          <MusicPlayer />
        </div>
      </main>
    </div>
  );
}
