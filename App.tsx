import React, { useState, useEffect, useCallback } from 'react';
import { GameBoard } from './components/GameBoard';
import { Scoreboard } from './components/Scoreboard';
import { GameOverModal } from './components/GameOverModal';
import { RefreshIcon, SoundOnIcon, SoundOffIcon } from './components/icons';
import { GRID_SIZE, COLORS } from './constants';
import type { Board, BlockColor } from './types';
import { playSound, SoundName } from './utils/sounds';

const App: React.FC = () => {
  const [board, setBoard] = useState<Board>([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const playSoundIfEnabled = useCallback((soundName: SoundName) => {
    if (!isMuted) {
      playSound(soundName);
    }
  }, [isMuted]);

  const createInitialBoard = useCallback((): Board => {
    let newBoard: Board = [];
    do {
        newBoard = Array.from({ length: GRID_SIZE }, () =>
            Array.from({ length: GRID_SIZE }, () => COLORS[Math.floor(Math.random() * COLORS.length)])
        );
    } while (!checkForMoves(newBoard));
    return newBoard;
  }, []);

  const newGame = useCallback(() => {
    playSoundIfEnabled('newGame');
    setBoard(createInitialBoard());
    setScore(0);
    setGameOver(false);
  }, [createInitialBoard, playSoundIfEnabled]);

  useEffect(() => {
    newGame();
  }, [newGame]);

  const checkForMoves = (currentBoard: Board): boolean => {
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const color = currentBoard[r][c];
        if (color) {
          if ((r + 1 < GRID_SIZE && currentBoard[r + 1][c] === color) ||
              (c + 1 < GRID_SIZE && currentBoard[r][c + 1] === color)) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const findMatches = (row: number, col: number): { row: number; col: number }[] => {
    const colorToMatch = board[row][col];
    if (!colorToMatch) return [];

    const matches: { row: number; col: number }[] = [];
    const visited: boolean[][] = Array(GRID_SIZE).fill(false).map(() => Array(GRID_SIZE).fill(false));
    const stack = [{ row, col }];

    while (stack.length > 0) {
      const current = stack.pop();
      if (!current) continue;
      const { row: r, col: c } = current;

      if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE || visited[r][c] || board[r][c] !== colorToMatch) {
        continue;
      }

      visited[r][c] = true;
      matches.push({ row: r, col: c });
      stack.push({ row: r + 1, col: c });
      stack.push({ row: r - 1, col: c });
      stack.push({ row: r, col: c + 1 });
      stack.push({ row: r, col: c - 1 });
    }
    return matches;
  };

  const handleBlockClick = (row: number, col: number) => {
    if (gameOver) return;

    const matches = findMatches(row, col);

    if (matches.length < 2) {
      playSoundIfEnabled('click');
      return;
    }

    playSoundIfEnabled('match');
    const newScore = score + matches.length * matches.length;
    setScore(newScore);
    
    let newBoard = board.map(r => [...r]);
    matches.forEach(({ row: r, col: c }) => {
      newBoard[r][c] = null;
    });

    // Gravity
    for (let c = 0; c < GRID_SIZE; c++) {
      let emptyRow = GRID_SIZE - 1;
      for (let r = GRID_SIZE - 1; r >= 0; r--) {
        if (newBoard[r][c] !== null) {
          [newBoard[emptyRow][c], newBoard[r][c]] = [newBoard[r][c], newBoard[emptyRow][c]];
          emptyRow--;
        }
      }
    }

    // Refill
    for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
            if (newBoard[r][c] === null) {
                newBoard[r][c] = COLORS[Math.floor(Math.random() * COLORS.length)];
            }
        }
    }

    if (!checkForMoves(newBoard)) {
      playSoundIfEnabled('gameOver');
      setGameOver(true);
    }
    
    setBoard(newBoard);
  };
  
  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center p-4 font-['Orbitron',_sans-serif]">
      <div className="w-full max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center justify-center">
        
        <div className="flex-shrink-0 w-full md:w-auto">
          <div className="p-6 bg-slate-900/50 rounded-2xl shadow-2xl backdrop-blur-md border border-slate-700/80 ring-1 ring-inset ring-slate-600/50">
            <h1 className="text-4xl md:text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-fuchsia-400 mb-6" style={{ textShadow: '0 0 12px rgba(100, 200, 255, 0.6)'}}>
              Match Block
            </h1>

            <div className="flex justify-between items-center gap-4 mb-6">
              <div className="flex-grow">
                <Scoreboard score={score} />
              </div>
              <button
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute sounds" : "Mute sounds"}
                className="flex-shrink-0 p-3 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-all duration-200 ring-1 ring-slate-600 hover:ring-cyan-400"
              >
                {isMuted ? <SoundOffIcon /> : <SoundOnIcon />}
              </button>
            </div>
            
            <button
              onClick={newGame}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-br from-fuchsia-600 to-cyan-600 hover:from-fuchsia-500 hover:to-cyan-500 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out hover:scale-105 shadow-lg hover:shadow-cyan-500/40"
            >
              <RefreshIcon />
              New Game
            </button>
          </div>
        </div>
        
        <div className="relative">
          <GameBoard board={board} onBlockClick={handleBlockClick} />
          {gameOver && <GameOverModal score={score} onPlayAgain={newGame} />}
        </div>
      </div>
    </div>
  );
};

export default App;