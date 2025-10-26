import React, { useState, useEffect, useRef } from 'react';

interface ScoreboardProps {
  score: number;
}

export const Scoreboard: React.FC<ScoreboardProps> = ({ score }) => {
  const [flash, setFlash] = useState(false);
  const prevScoreRef = useRef(score);

  useEffect(() => {
    if (score > prevScoreRef.current) {
      setFlash(true);
      const timer = setTimeout(() => setFlash(false), 200);
      return () => clearTimeout(timer);
    }
    prevScoreRef.current = score;
  }, [score]);
  
  const flashClass = flash ? 'text-cyan-300 scale-110' : 'text-white';

  return (
    <div className="p-4 bg-black/50 rounded-lg text-center shadow-inner ring-1 ring-slate-600/80">
      <div className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">Score</div>
      <div className={`text-4xl font-bold tabular-nums transition-all duration-200 ${flashClass}`} style={{ textShadow: '0 0 8px rgba(100, 200, 255, 0.5)'}}>
        {score}
      </div>
    </div>
  );
};