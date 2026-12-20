import { WorldInfo } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_amtech_arena_1797747066818.jpg';

export const WORLDS: WorldInfo[] = [
  {
    id: 1,
    code: 'World 01',
    title: 'JavaScript Foundations',
    subtitle: 'Syntax, memory, logic, and reusable functions',
    description:
      'Build rock-solid instincts from your first console output to variables, data types, operators, template literals, conditionals, loops, and functions.',
    image: '/src/assets/images/world_foundations_1797747066454.jpg',
    levelRange: [1, 8],
    bonusXp: 150,
  },
  {
    id: 2,
    code: 'World 02',
    title: 'Logic & Mastery',
    subtitle: 'Data structures, browser DOM, events, and debugging',
    description:
      'Think like a web engineer with arrays, modern array methods, objects, destructuring, higher-order functions, DOM manipulation, events, and error handling.',
    image: '/src/assets/images/world_logic_1797747065681.jpg',
    levelRange: [9, 16],
    bonusXp: 200,
    requiredCompletedWorld: 1,
  },
  {
    id: 3,
    code: 'World 03',
    title: 'JavaScript Beyond',
    subtitle: 'Async flows, APIs, closures, storage, and shipping an app',
    description:
      'Master callbacks, promises, async/await, Fetch & JSON, ES6+ features, closures, localStorage, and build a working task management web app.',
    image: '/src/assets/images/world_beyond_1797747070309.jpg',
    levelRange: [17, 24],
    bonusXp: 300,
    requiredCompletedWorld: 2,
  },
];
