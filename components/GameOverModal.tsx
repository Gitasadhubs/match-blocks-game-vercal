import React from 'react';
import { RefreshIcon } from './icons';

interface GameOverModalProps {
  score: number;
  onPlayAgain: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({ score, onPlayAgain }) => {
  return (
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl z-10">
      <div className="text-center p-8 bg-slate-900/50 rounded-2xl ring-1 ring-cyan-500/50 shadow-2xl shadow-cyan-500/20">
        <h2 className="text-4xl font-extrabold text-white mb-2" style={{ textShadow: '0 0 10px rgba(255,255,255,0.5)'}}>Game Over</h2>
        <p className="text-lg text-slate-300 mb-4">Your final score is:</p>
        <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-fuchsia-400 mb-8">{score}</p>
        <button
          onClick={onPlayAgain}
          className="flex items-center justify-center gap-2 bg-gradient-to-br from-fuchsia-600 to-cyan-600 hover:from-fuchsia-500 hover:to-cyan-500 text-white font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 ease-in-out hover:scale-105 shadow-lg hover:shadow-cyan-500/40"
        >
          <RefreshIcon />
          Play Again
        </button>
      </div>
    </div>
  );
};