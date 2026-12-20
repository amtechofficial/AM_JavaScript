export type ViewId =
  | 'landing'
  | 'dashboard'
  | 'map'
  | 'studio'
  | 'lab'
  | 'bughunter'
  | 'project';

export type WorldId = 1 | 2 | 3;

export type Difficulty = 'guided' | 'easy' | 'medium' | 'advanced';

export type VisualizationId =
  | 'memory'
  | 'declarations'
  | 'datatypes'
  | 'conditionals'
  | 'loops'
  | 'callstack'
  | 'arrays'
  | 'objects'
  | 'hof'
  | 'dom'
  | 'bubbling'
  | 'promises'
  | 'asyncawait';

export interface WorldInfo {
  id: WorldId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  levelRange: [number, number];
  bonusXp: number;
  requiredCompletedWorld?: WorldId;
}

export interface TestCase {
  id: string;
  label: string;
  /**
   * JavaScript snippet evaluated inside the sandbox AFTER student code runs.
   * Available helpers:
   * - `logs`: array of stringified console.log lines
   * - `rawLogs`: array of raw logged argument arrays
   * - `source`: trimmed student source code string
   * - `storage`: sandboxed key-value object mirroring localStorage
   * - `dom`: sandboxed lightweight DOM state
   * Must return `{ pass: boolean, detail?: string }` or a boolean.
   */
  testCode: string;
  failHint: string;
}

export interface Challenge {
  id: string;
  difficulty: Difficulty;
  title: string;
  prompt: string;
  expectedOutput: string;
  starterCode: string;
  hints: string[];
  solutionCode: string;
  solutionExplanation: string;
  tests: TestCase[];
  xp: number;
  isAsync?: boolean;
}

export interface LevelConcept {
  summary: string;
  analogy: string;
  whyItMatters: string;
  exampleCode: string;
  exampleOutput: string;
}

export interface Level {
  id: number;
  worldId: WorldId;
  title: string;
  shortDesc: string;
  scenario: string;
  expectedSummary: string;
  concept: LevelConcept;
  visualId?: VisualizationId;
  challenges: Challenge[];
  completionXp: number;
  isFinalProject?: boolean;
}

export interface BugChallenge {
  id: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  title: string;
  topic: string;
  description: string;
  expectedOutput: string;
  brokenCode: string;
  hints: string[];
  solutionCode: string;
  explanation: string;
  tests: TestCase[];
  xp: number;
  isAsync?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'box' | 'repeat' | 'cpu' | 'layers' | 'layout' | 'bug' | 'zap' | 'trophy';
}

export interface ConsoleEntry {
  type: 'log' | 'warn' | 'error' | 'info' | 'result';
  text: string;
}

export interface TestResult {
  id: string;
  label: string;
  pass: boolean;
  detail?: string;
  failHint: string;
}

export interface ExecutionResult {
  logs: ConsoleEntry[];
  error?: string;
  timedOut?: boolean;
  testResults: TestResult[];
  allPassed: boolean;
  durationMs: number;
}

export interface ProjectFiles {
  html: string;
  css: string;
  js: string;
}

export interface UserProgress {
  xp: number;
  completedChallenges: string[];
  completedLevels: number[];
  solvedBugs: string[];
  unlockedAchievements: string[];
  streak: number;
  lastActiveDate: string;
  savedCode: Record<string, string>;
  projectFiles?: ProjectFiles;
  projectCompleted: boolean;
  unlockedAllPreview?: boolean;
}

export interface ToastNotice {
  id: string;
  kind: 'xp' | 'achievement' | 'level' | 'world';
  title: string;
  subtitle?: string;
}
