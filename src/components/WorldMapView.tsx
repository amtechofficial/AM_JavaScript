import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, Play, Star } from 'lucide-react';
import { LEVELS } from '../data/levels';
import { WORLDS } from '../data/worlds';
import { isLevelUnlocked } from '../lib/storage';
import { UserProgress, WorldId } from '../types';

interface WorldMapViewProps {
  progress: UserProgress;
  initialWorldFilter?: WorldId | 'all';
  onSelectLevel: (levelId: number) => void;
  onToggleUnlockPreview: () => void;
}

export function WorldMapView({
  progress,
  initialWorldFilter = 'all',
  onSelectLevel,
  onToggleUnlockPreview,
}: WorldMapViewProps) {
  const [filter, setFilter] = useState<'all' | WorldId>(initialWorldFilter);

  const visibleWorlds =
    filter === 'all' ? WORLDS : WORLDS.filter((w) => w.id === filter);

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E2D45] pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-[#F5F7FA]">
            JavaScript World Map
          </h1>
          <p className="mt-1.5 text-sm text-[#AAB6C8]">
            24 progressive coding levels across three worlds. Complete each level to unlock the next mission.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Interactive filter segmented control */}
          <div className="flex items-center gap-1 rounded-md border border-[#1E2D45] bg-[#0B1424] p-1">
            {(['all', 1, 2, 3] as const).map((w) => (
              <button
                key={String(w)}
                type="button"
                onClick={() => setFilter(w)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === w
                    ? 'bg-[#F7DF1E] text-[#080F1D]'
                    : 'text-[#AAB6C8] hover:text-[#F5F7FA]'
                }`}
              >
                {w === 'all' ? 'All Worlds' : `World 0${w}`}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleUnlockPreview}
            className="rounded-md border border-[#1E2D45] px-3 py-2 text-xs font-medium text-[#AAB6C8] transition-colors hover:text-[#F5F7FA] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {progress.unlockedAllPreview ? 'Lock mode' : 'Unlock all'}
          </button>
        </div>
      </div>

      {/* World Sections */}
      <div className="space-y-12">
        {visibleWorlds.map((world) => {
          const levels = LEVELS.filter((l) => l.worldId === world.id);
          const doneCount = levels.filter((l) =>
            progress.completedLevels.includes(l.id)
          ).length;

          return (
            <section key={world.id} className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#F7DF1E] tabular-nums">
                    {world.code} · {doneCount} / {levels.length} completed · +{world.bonusXp} XP world bonus
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-[#F5F7FA]">
                    {world.title}
                  </h2>
                </div>
                <p className="max-w-md text-xs text-[#AAB6C8]">
                  {world.subtitle}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {levels.map((level, idx) => {
                  const unlocked = isLevelUnlocked(level.id, progress);
                  const completed = progress.completedLevels.includes(level.id);
                  const doneCh = level.challenges.filter((c) =>
                    progress.completedChallenges.includes(c.id)
                  ).length;

                  return (
                    <motion.button
                      key={level.id}
                      type="button"
                      disabled={!unlocked}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: Math.min(idx * 0.03, 0.2),
                      }}
                      onClick={() => onSelectLevel(level.id)}
                      className={`group flex flex-col rounded-lg border p-5 text-left transition-colors ${
                        completed
                          ? 'border-[#35C98A]/45 bg-[#111C2E] hover:border-[#35C98A]'
                          : unlocked
                          ? 'border-[#1E2D45] bg-[#111C2E] hover:border-[#F7DF1E]/65 cursor-pointer'
                          : 'cursor-not-allowed border-[#152136] bg-[#0B1322] opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs tabular-nums">
                        <span className="font-mono font-semibold text-[#F7DF1E]">
                          Level {String(level.id).padStart(2, '0')}
                        </span>
                        {completed ? (
                          <span className="inline-flex items-center gap-1 text-[#35C98A]">
                            <CheckCircle2 size={14} />
                            Done
                          </span>
                        ) : unlocked ? (
                          <span className="inline-flex items-center gap-1 text-[#AAB6C8] group-hover:text-[#F7DF1E]">
                            <Play size={13} />
                            Play
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#6E809D]">
                            <Lock size={13} />
                            Locked
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-base font-semibold text-[#F5F7FA]">
                        {level.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#AAB6C8]">
                        {level.shortDesc}
                      </p>

                      <div className="mt-auto flex items-center justify-between border-t border-[#1E2D45] pt-3.5 text-xs text-[#8C9DB5] tabular-nums">
                        <span>
                          {level.isFinalProject
                            ? 'Capstone Project'
                            : `${doneCh} / ${level.challenges.length} challenges`}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#F7DF1E]">
                          <Star size={12} />+{level.completionXp} XP
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
