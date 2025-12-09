import { WIN_LINES } from "~/constants";

import { PLAYER_TYPE, DIFFICULTY } from "~/enums";

export const findWinner = (
  board: Array<PLAYER_TYPE | "">,
  symbol: PLAYER_TYPE,
): number[] | null => {
  for (const combo of WIN_LINES) {
    const [a, b, c] = combo;

    if (board[a] === symbol && board[b] === symbol && board[c] === symbol) {
      return combo;
    }
  }

  return null;
};

export const findLine = (
  board: Array<PLAYER_TYPE | "">,
  symbol: PLAYER_TYPE,
): number | null => {
  for (const [a, b, c] of WIN_LINES) {
    const line = [board[a], board[b], board[c]];

    const filledCount = line.filter((cell) => cell === symbol).length;

    const emptyIndex = [a, b, c].find((i) => !board[i]);

    if (filledCount === 2 && emptyIndex !== undefined) {
      return emptyIndex;
    }
  }

  return null;
};

export const emptyCells = (board: Array<PLAYER_TYPE | "">): number[] => {
  return board
    .map((cell: PLAYER_TYPE | "", i: number) => (cell ? null : i))
    .filter((i: number | null): i is number => i !== null);
};


const getOptimalMove = (
  board: Array<PLAYER_TYPE | "">,
  empties: number[],
): number | null => {
  // Priority 1: Win immediately if possible
  const winMove = findLine(board, PLAYER_TYPE.COMPUTER);
  if (winMove !== null) {
    return winMove;
  }

  // Priority 2: Block user from winning
  const blockMove = findLine(board, PLAYER_TYPE.USER);
  if (blockMove !== null) {
    return blockMove;
  }

  // Priority 3: Take center
  if (empties.includes(4)) {
    return 4;
  }

  // Priority 4: Take corners
  const corners = empties.filter((i: number) => [0, 2, 6, 8].includes(i));
  if (corners.length) {
    return corners[Math.floor(Math.random() * corners.length)];
  }

  // Fallback: take any empty cell
  return empties.length
    ? empties[Math.floor(Math.random() * empties.length)]
    : null;
};

const getMediumMove = (
  board: Array<PLAYER_TYPE | "">,
  empties: number[],
): number => {
  // Can still win - always take it
  const winMove = findLine(board, PLAYER_TYPE.COMPUTER);

  if (winMove !== null) {
    return winMove;
  }

  // Must block - most of the time (80% chance)
  const blockMove = findLine(board, PLAYER_TYPE.USER);

  if (blockMove !== null && Math.random() < 0.8) {
    return blockMove;
  }

  // Otherwise play somewhat strategically (50% center/corners, 50% random)
  if (Math.random() < 0.5) {
    if (empties.includes(4)) {
      return 4;
    }

    const corners = empties.filter((i: number) => [0, 2, 6, 8].includes(i));
    
    if (corners.length) {
      return corners[Math.floor(Math.random() * corners.length)];
    }
  }

  return empties[Math.floor(Math.random() * empties.length)];
};

const getEasyMove = (
  board: Array<PLAYER_TYPE | "">,
  empties: number[],
): number => {
  // Only win if it's obvious - 40% chance
  const winMove = findLine(board, PLAYER_TYPE.COMPUTER);

  if (winMove !== null && Math.random() < 0.4) {
    return winMove;
  }

  // Only block sometimes - 30% chance
  const blockMove = findLine(board, PLAYER_TYPE.USER);

  if (blockMove !== null && Math.random() < 0.3) {
    return blockMove;
  }

  // Mostly just random
  return empties[Math.floor(Math.random() * empties.length)];
};

export const chooseMove = (
  board: Array<PLAYER_TYPE | "">,
  difficulty: DIFFICULTY = DIFFICULTY.MEDIUM,
): number => {
  const empties = emptyCells(board);

  switch (difficulty) {
    case DIFFICULTY.HARD:
      // Always play perfectly
      return getOptimalMove(board, empties) ?? empties[Math.floor(Math.random() * empties.length)];

    case DIFFICULTY.MEDIUM:
      // Play with some mistakes - strategic but not perfect
      return getMediumMove(board, empties);

    case DIFFICULTY.EASY:
    default:
      // Play poorly - often misses opportunities
      return getEasyMove(board, empties);
  }
};
