
import type { COLORS } from './constants';

export type BlockColor = typeof COLORS[number];

export type Board = (BlockColor | null)[][];
