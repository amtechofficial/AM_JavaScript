import { UserProgress } from '../types';
import { WORLDS } from '../data/worlds';

const STORAGE_KEY = 'amtech_js_world_progress_v1';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function createDefaultProgress(): UserProgress {
  return {
    xp: 0,
    completedChallenges: [],
    completedLevels: [],
    solvedBugs: [],
    unlockedAchievements: [],
    streak: 1,
    lastActiveDate: todayIso(),
    savedCode: {},
    projectCompleted: false,
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = todayIso();
    const last = parsed.lastActiveDate || today;
    let streak = typeof parsed.streak === 'number' ? parsed.streak : 1;

    if (last === today) {
      streak = Math.max(1, streak);
    } else if (last === yesterdayIso()) {
      streak += 1;
    } else {
      streak = 1;
    }

    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      completedChallenges: Array.isArray(parsed.completedChallenges) ? parsed.completedChallenges : [],
      completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
      solvedBugs: Array.isArray(parsed.solvedBugs) ? parsed.solvedBugs : [],
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
      streak,
      lastActiveDate: today,
      savedCode: parsed.savedCode && typeof parsed.savedCode === 'object' ? parsed.savedCode : {},
      projectFiles: parsed.projectFiles,
      projectCompleted: Boolean(parsed.projectCompleted),
      unlockedAllPreview: Boolean(parsed.unlockedAllPreview),
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function isWorldCompleted(worldId: number, completedLevels: number[]): boolean {
  const world = WORLDS.find((w) => w.id === worldId);
  if (!world) return false;
  const [start, end] = world.levelRange;
  for (let i = start; i <= end; i++) {
    if (!completedLevels.includes(i)) return false;
  }
  return true;
}

export function isWorldUnlocked(worldId: number, progress: UserProgress): boolean {
  if (worldId === 1 || progress.unlockedAllPreview) return true;
  const world = WORLDS.find((w) => w.id === worldId);
  if (!world || !world.requiredCompletedWorld) return true;
  return isWorldCompleted(world.requiredCompletedWorld, progress.completedLevels);
}

export function isLevelUnlocked(levelId: number, progress: UserProgress): boolean {
  if (levelId === 1 || progress.unlockedAllPreview) return true;
  return (
    progress.completedLevels.includes(levelId) ||
    progress.completedLevels.includes(levelId - 1)
  );
}

export function getNextRecommendedLevel(progress: UserProgress): number {
  for (let i = 1; i <= 24; i++) {
    if (!progress.completedLevels.includes(i)) return i;
  }
  return 24;
}

export function evaluateNewAchievements(progress: UserProgress): string[] {
  const earned = new Set(progress.unlockedAchievements);
  const newlyUnlocked: string[] = [];

  const grant = (id: string, condition: boolean) => {
    if (condition && !earned.has(id)) {
      earned.add(id);
      newlyUnlocked.push(id);
    }
  };

  grant(
    'first-line',
    progress.completedChallenges.length >= 1 || progress.solvedBugs.length >= 1
  );
  grant('variable-master', progress.completedLevels.includes(2));
  grant('loop-explorer', progress.completedLevels.includes(7));
  grant(
    'function-architect',
    progress.completedLevels.includes(8) && isWorldCompleted(1, progress.completedLevels)
  );
  grant(
    'array-wizard',
    progress.completedLevels.includes(9) && progress.completedLevels.includes(10)
  );
  grant(
    'dom-manipulator',
    progress.completedLevels.includes(14) && progress.completedLevels.includes(15)
  );
  grant('bug-hunter', progress.solvedBugs.length >= 3);
  grant(
    'async-master',
    progress.completedLevels.includes(18) &&
      progress.completedLevels.includes(19) &&
      progress.completedLevels.includes(20)
  );
  grant('js-champion', progress.projectCompleted || progress.completedLevels.includes(24));

  return newlyUnlocked;
}

export function getRankInfo(xp: number): { title: string; levelNum: number; nextLevelXp: number; currentFloor: number; percent: number } {
  const step = 250;
  const levelNum = Math.floor(xp / step) + 1;
  const currentFloor = (levelNum - 1) * step;
  const nextLevelXp = levelNum * step;
  const percent = Math.min(100, Math.round(((xp - currentFloor) / step) * 100));

  let title = 'Syntax Explorer';
  if (levelNum >= 10) title = 'JavaScript Champion';
  else if (levelNum >= 7) title = 'Async Architect';
  else if (levelNum >= 5) title = 'Logic Engineer';
  else if (levelNum >= 3) title = 'Code Builder';

  return { title, levelNum, nextLevelXp, currentFloor, percent };
}
