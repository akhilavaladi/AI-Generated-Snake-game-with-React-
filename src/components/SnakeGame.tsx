import { useSnakeGame } from '../hooks/useSnakeGame';
import { motion } from 'motion/react';

export default function SnakeGame() {
  const { snake, food, score, gameOver, isPaused, resetGame, gridSize } = useSnakeGame();

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto mt-8">
      <div className="flex justify-between w-full mb-2 px-1 border-b-2 border-[#00FFFF]">
        <div className="text-[#00FFFF] font-vt text-2xl uppercase tracking-widest">
          DATA_YIELD: {score}
        </div>
        <div className="text-[#FF00FF] font-vt text-2xl uppercase tracking-widest flex items-center animate-pulse">
          {isPaused ? 'HALTED' : 'EXEC'}
        </div>
      </div>

      <div 
        className="relative bg-black border-4 border-[#FF00FF] overflow-hidden"
        style={{
          width: '100%',
          aspectRatio: '1/1',
          maxWidth: '500px'
        }}
      >
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #00FFFF 1px, transparent 1px), linear-gradient(to bottom, #00FFFF 1px, transparent 1px)',
            backgroundSize: `${100 / gridSize}% ${100 / gridSize}%`
          }}
        />

        {/* Food */}
        <motion.div
          className="absolute bg-[#FF00FF]"
          style={{
            width: `${100 / gridSize}%`,
            height: `${100 / gridSize}%`,
            left: `${(food.x / gridSize) * 100}%`,
            top: `${(food.y / gridSize) * 100}%`,
          }}
          animate={{ opacity: [1, 0, 1] }}
          transition={{ repeat: Infinity, duration: 0.2 }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute ${isHead ? 'bg-[#00FFFF] z-10' : 'bg-[#00FFFF]/70 z-0'}`}
              style={{
                width: `${100 / gridSize}%`,
                height: `${100 / gridSize}%`,
                left: `${(segment.x / gridSize) * 100}%`,
                top: `${(segment.y / gridSize) * 100}%`,
              }}
            />
          );
        })}

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 border-8 border-[#FF00FF]">
            <div className="glitch-wrapper mb-4">
              <h2 className="text-3xl md:text-5xl font-pixel text-[#FF00FF] uppercase text-center glitch" data-text="FATAL_EXCEPTION">
                FATAL_EXCEPTION
              </h2>
            </div>
            <p className="text-[#00FFFF] font-vt text-3xl mb-8">TOTAL_YIELD: {score}</p>
            <button
              onClick={resetGame}
              className="px-6 py-2 bg-black border-4 border-[#00FFFF] text-[#00FFFF] font-pixel text-sm uppercase hover:bg-[#00FFFF] hover:text-black transition-none"
            >
              INIT_REBOOT()
            </button>
          </div>
        )}
      </div>
      
      <div className="mt-4 text-[#FF00FF] font-vt text-xl uppercase tracking-widest text-center">
        INPUT: [W,A,S,D] | INTERRUPT: [SPACE]
      </div>
    </div>
  );
}
