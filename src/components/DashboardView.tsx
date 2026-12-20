import { motion } from 'framer-motion';
import {
  ArrowRight,
  Box,
  Bug,
  Code2,
  Cpu,
  Flame,
  Layers,
  Layout,
  Lock,
  Repeat,
  Trophy,
  Zap,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { LEVELS } from '../data/levels';
import { WORLDS } from '../data/worlds';
import {
  getNextRecommendedLevel,
  getRankInfo,
  isWorldCompleted,
  isWorldUnlocked,
} from '../lib/storage';
import { Achievement, UserProgress, ViewId } from '../types';

interface DashboardViewProps {
  progress: UserProgress;
  onStartLevel: (levelId: number) => void;
  onNavigate: (view: ViewId) => void;
  onToggleUnlockPreview: () => void;
}

function AchievementGlyph({ icon, unlocked }: { icon: Achievement['icon']; unlocked: boolean }) {
  const cls = unlocked ? 'text-[#F7DF1E]' : 'text-[#4E617D]';
  switch (icon) {
    case 'code': return <Code2 size={18} className={cls} />;
    case 'box': return <Box size={18} className={cls} />;
    case 'repeat': return <Repeat size={18} className={cls} />;
    case 'cpu': return <Cpu size={18} className={cls} />;
    case 'layers': return <Layers size={18} className={cls} />;
    case 'layout': return <Layout size={18} className={cls} />;
    case 'bug': return <Bug size={18} className={cls} />;
    case 'zap': return <Zap size={18} className={cls} />;
    case 'trophy': return <Trophy size={18} className={cls} />;
  }
}

export function DashboardView({
  progress,
  onStartLevel,
  onNavigate,
  onToggleUnlockPreview,
}: DashboardViewProps) {
  const rank = getRankInfo(progress.xp);
  const nextLevelId = getNextRecommendedLevel(progress);
  const nextLevel = LEVELS.find((l) => l.id === nextLevelId) || LEVELS[0];
  const overallPercent = Math.round((progress.completedLevels.length / 24) * 100);

  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Header Banner */}
      <section className="flex flex-col justify-between gap-6 border-b border-[#1E2D45] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#F7DF1E] tabular-nums">
            Rank {rank.levelNum} · {rank.title}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
            Welcome back to the arena
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#AAB6C8]">
            Next recommended mission: Level {String(nextLevel.id).padStart(2, '0')} — {nextLevel.title}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onToggleUnlockPreview}
            className="rounded-md border border-[#1E2D45] px-4 py-2.5 text-xs font-medium text-[#AAB6C8] transition-colors hover:border-[#2C4163] hover:text-[#F5F7FA] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {progress.unlockedAllPreview ? 'Restore sequential lock' : 'Unlock all levels'}
          </button>
          <button
            type="button"
            onClick={() =>
              nextLevel.isFinalProject
                ? onNavigate('project')
                : onStartLevel(nextLevel.id)
            }
            className="inline-flex items-center gap-2 rounded-md bg-[#F7DF1E] px-5 py-2.5 text-sm font-semibold text-[#080F1D] transition-colors hover:bg-[#FFE838] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Continue Learning
            <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* Core Metrics Row */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-[#1E2D45] bg-[#111C2E] p-5">
          <p className="text-xs text-[#AAB6C8]">Total XP</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#F7DF1E] tabular-nums">
            {progress.xp}
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#080F1D]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: Math.max(0.03, rank.percent / 100) }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-[#F7DF1E]"
            />
          </div>
          <p className="mt-1.5 text-xs text-[#8C9DB5] tabular-nums">
            {rank.nextLevelXp - progress.xp} XP to Rank {rank.levelNum + 1}
          </p>
        </div>

        <div className="rounded-lg border border-[#1E2D45] bg-[#111C2E] p-5">
          <p className="text-xs text-[#AAB6C8]">Completed Levels</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#F5F7FA] tabular-nums">
            {progress.completedLevels.length}{' '}
            <span className="text-base font-normal text-[#8C9DB5]">/ 24</span>
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#080F1D]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: Math.max(progress.completedLevels.length > 0 ? 0.04 : 0, overallPercent / 100) }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-[#35C98A]"
            />
          </div>
          <p className="mt-1.5 text-xs text-[#8C9DB5] tabular-nums">
            {overallPercent}% overall progress
          </p>
        </div>

        <div className="rounded-lg border border-[#1E2D45] bg-[#111C2E] p-5">
          <p className="text-xs text-[#AAB6C8]">Current Streak</p>
          <div className="mt-2 flex items-baseline gap-2">
            <p className="font-display text-3xl font-bold text-[#F5F7FA] tabular-nums">
              {progress.streak}
            </p>
            <span className="text-sm text-[#8C9DB5]">
              {progress.streak === 1 ? 'day' : 'days'}
            </span>
            <Flame size={18} className="ml-auto text-[#F7DF1E]" />
          </div>
          <p className="mt-4 text-xs text-[#8C9DB5] tabular-nums">
            {progress.completedChallenges.length} challenges passed
          </p>
        </div>

        <div className="rounded-lg border border-[#1E2D45] bg-[#111C2E] p-5">
          <p className="text-xs text-[#AAB6C8]">Bug Hunter</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#F5F7FA] tabular-nums">
            {progress.solvedBugs.length}{' '}
            <span className="text-base font-normal text-[#8C9DB5]">/ 9</span>
          </p>
          <button
            type="button"
            onClick={() => onNavigate('bughunter')}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#F7DF1E] hover:underline cursor-pointer"
          >
            Open debugging arena
            <ArrowRight size={13} />
          </button>
        </div>
      </section>

      {/* Three Worlds Grid */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#F5F7FA]">Learning Worlds</h2>
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="text-xs font-medium text-[#AAB6C8] transition-colors hover:text-[#F7DF1E] cursor-pointer"
          >
            Open interactive map
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {WORLDS.map((world) => {
            const unlocked = isWorldUnlocked(world.id, progress);
            const completed = isWorldCompleted(world.id, progress.completedLevels);
            const [start, end] = world.levelRange;
            const totalInWorld = end - start + 1;
            const doneInWorld = progress.completedLevels.filter(
              (id) => id >= start && id <= end
            ).length;
            const pct = Math.round((doneInWorld / totalInWorld) * 100);
            const targetLevel =
              Array.from({ length: totalInWorld }, (_, i) => start + i).find(
                (id) => !progress.completedLevels.includes(id)
              ) || start;

            return (
              <div
                key={world.id}
                className={`flex flex-col overflow-hidden rounded-lg border bg-[#111C2E] transition-colors ${
                  unlocked
                    ? 'border-[#1E2D45] hover:border-[#F7DF1E]/45'
                    : 'border-[#162236] opacity-80'
                }`}
              >
                <div className="relative h-40 w-full overflow-hidden bg-[#080F1D]">
                  <img
                    src={world.image}
                    alt={world.title}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${
                      unlocked ? '' : 'grayscale opacity-50'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111C2E] via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F7DF1E] tabular-nums">
                      {world.code} · Levels {start}–{end}
                    </span>
                    <span className="flex items-center gap-1 text-[#AAB6C8]">
                      {completed ? (
                        <span className="text-[#35C98A]">Completed</span>
                      ) : unlocked ? (
                        <span>Unlocked</span>
                      ) : (
                        <>
                          <Lock size={12} />
                          <span>Locked</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold text-[#F5F7FA]">
                    {world.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#AAB6C8]">
                    {world.subtitle}
                  </p>

                  <div className="mt-5">
                    <div className="mb-1.5 flex items-center justify-between text-xs text-[#AAB6C8] tabular-nums">
                      <span>
                        {doneInWorld} / {totalInWorld} levels
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#080F1D]">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: pct / 100 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: 'left' }}
                        className={`h-full w-full ${
                          completed ? 'bg-[#35C98A]' : 'bg-[#F7DF1E]'
                        }`}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() =>
                      targetLevel === 24
                        ? onNavigate('project')
                        : onStartLevel(targetLevel)
                    }
                    className={`mt-5 inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      unlocked
                        ? 'bg-[#0B3A75] text-[#F5F7FA] hover:bg-[#0F4C99]'
                        : 'cursor-not-allowed bg-[#162236] text-[#6E809D]'
                    }`}
                  >
                    {unlocked
                      ? completed
                        ? 'Review World'
                        : `Enter Level ${String(targetLevel).padStart(2, '0')}`
                      : `Complete World 0${world.requiredCompletedWorld} first`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievement Badges */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#F5F7FA]">
            Achievement Badges
          </h2>
          <span className="text-xs text-[#AAB6C8] tabular-nums">
            {progress.unlockedAchievements.length} / {ACHIEVEMENTS.length} unlocked
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`flex items-start gap-3.5 rounded-lg border p-4 transition-colors ${
                  unlocked
                    ? 'border-[#F7DF1E]/40 bg-[#111C2E]'
                    : 'border-[#1A273D] bg-[#0B1424]/70 opacity-75'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${
                    unlocked
                      ? 'border-[#F7DF1E]/40 bg-[#F7DF1E]/10'
                      : 'border-[#1E2D45] bg-[#080F1D]'
                  }`}
                >
                  <AchievementGlyph icon={ach.icon} unlocked={unlocked} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F5F7FA]">
                    {ach.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#AAB6C8]">
                    {ach.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
