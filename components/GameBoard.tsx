import React from 'react';
import { Block } from './Block';
import type { Board } from '../types';
import { GRID_SIZE } from '../constants';

interface GameBoardProps {
  board: Board;
  onBlockClick: (row: number, col: number) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({ board, onBlockClick }) => {
  return (
    <div
      className="p-2 md:p-3 bg-slate-900/50 rounded-2xl shadow-2xl backdrop-blur-md border border-slate-700/80 grid gap-1.5 md:gap-2 ring-2 ring-slate-800/60"
      style={{
        gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
        gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
      }}
    >
      {board.map((row, rowIndex) =>
        row.map((color, colIndex) => (
          <Block
            key={`${rowIndex}-${colIndex}`}
            color={color}
            onClick={() => onBlockClick(rowIndex, colIndex)}
          />
        ))
      )}
    </div>
  );
};