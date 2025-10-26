import React from 'react';
import type { BlockColor } from '../types';

interface BlockProps {
  color: BlockColor | null;
  onClick: () => void;
}

const colorClasses: Record<BlockColor, string> = {
  red: 'bg-red-500 border-red-300/80 shadow-red-500/40',
  green: 'bg-green-500 border-green-300/80 shadow-green-500/40',
  blue: 'bg-blue-500 border-blue-300/80 shadow-blue-500/40',
  yellow: 'bg-yellow-400 border-yellow-200/80 shadow-yellow-400/40',
  purple: 'bg-purple-500 border-purple-300/80 shadow-purple-500/40',
  orange: 'bg-orange-500 border-orange-300/80 shadow-orange-500/40',
};

export const Block: React.FC<BlockProps> = ({ color, onClick }) => {
  const baseClasses = "w-10 h-10 md:w-12 md:h-12 rounded-lg cursor-pointer transition-all duration-150 ease-in-out hover:scale-110 active:scale-100 border-t-2 border-l-2 shadow-inner shadow-black/30";
  const blockColorClass = color ? colorClasses[color] : 'bg-transparent border-transparent shadow-none';
  const hoverClasses = color ? 'hover:shadow-lg' : '';

  return (
    <div
      onClick={onClick}
      className={`${baseClasses} ${blockColorClass} ${hoverClasses}`}
      style={{ willChange: 'transform, box-shadow' }}
    />
  );
};