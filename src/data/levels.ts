import { Level } from '../types';
import { LEVELS_WORLD_1 } from './levelsWorld1';
import { LEVELS_WORLD_2 } from './levelsWorld2';
import { LEVELS_WORLD_3 } from './levelsWorld3';

export const LEVELS: Level[] = [
  ...LEVELS_WORLD_1,
  ...LEVELS_WORLD_2,
  ...LEVELS_WORLD_3,
];

export function getLevelById(id: number): Level {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
