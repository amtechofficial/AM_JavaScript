import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ACHIEVEMENTS } from './data/achievements';
import { getLevelById } from './data/levels';
import { WORLDS } from './data/worlds';
import {
  isSoundMuted,
  playBadgeUnlock,
  playClick,
  playLevelUp,
  playSuccess,
  setSoundMuted,
} from './lib/sound';
import {
  evaluateNewAchievements,
  getNextRecommendedLevel,
  isWorldCompleted,
  loadProgress,
  saveProgress,
} from './lib/storage';
import {
  BugChallenge,
  Challenge,
  ProjectFiles,
  ToastNotice,
  UserProgress,
  ViewId,
  VisualizationId,
  WorldId,
} from './types';
import { BugHunterView } from './components/BugHunterView';
import { CodingStudioView } from './components/CodingStudioView';
import { DashboardView } from './components/DashboardView';
import { FinalProjectView } from './components/FinalProjectView';
import { LandingView } from './components/LandingView';
import { Navbar } from './components/Navbar';
import { RewardToasts } from './components/RewardToasts';
import { VisualLabView } from './components/VisualLabView';
import { WorldMapView } from './components/WorldMapView';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeView, setActiveView] = useState<ViewId>('landing');
  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [mapWorldFilter, setMapWorldFilter] = useState<WorldId | 'all'>('all');
  const [activeVisualId, setActiveVisualId] = useState<VisualizationId>('loops');
  const [toasts, setToasts] = useState<ToastNotice[]>([]);
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Subtle sci-fi click feedback across all interactive buttons and links
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const control = target.closest('button, a');
      if (!control) return;
      if (control.hasAttribute('disabled') || control.getAttribute('aria-disabled') === 'true') return;
      if (control.getAttribute('data-sound-toggle') === 'true') return;
      playClick();
    };
    document.addEventListener('click', handleGlobalClick, true);
    return () => document.removeEventListener('click', handleGlobalClick, true);
  }, []);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
  };

  const pushToast = (toast: Omit<ToastNotice, 'id'>) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const applyAchievementsAndNotify = (next: UserProgress): UserProgress => {
    const newlyUnlocked = evaluateNewAchievements(next);
    if (newlyUnlocked.length === 0) return next;
    playBadgeUnlock();
    newlyUnlocked.forEach((achId) => {
      const def = ACHIEVEMENTS.find((a) => a.id === achId);
      if (def) {
        pushToast({
          kind: 'achievement',
          title: `Badge Unlocked: ${def.title}`,
          subtitle: def.description,
        });
      }
    });
    return {
      ...next,
      unlockedAchievements: [...next.unlockedAchievements, ...newlyUnlocked],
    };
  };

  const handleSaveCode = (key: string, code: string) => {
    setProgress((prev) => ({
      ...prev,
      savedCode: { ...prev.savedCode, [key]: code },
    }));
  };

  const handleChallengePassed = (levelId: number, challenge: Challenge) => {
    const level = getLevelById(levelId);
    const alreadyDoneCh = progress.completedChallenges.includes(challenge.id);
    const alreadyDoneLvl = progress.completedLevels.includes(levelId);

    let xpEarned = 0;
    const completedChallenges = alreadyDoneCh
      ? progress.completedChallenges
      : [...progress.completedChallenges, challenge.id];

    if (!alreadyDoneCh) {
      xpEarned += challenge.xp;
    }

    const levelAllPassed = level.challenges.every((c) =>
      completedChallenges.includes(c.id)
    );
    let levelJustCompleted = false;
    const completedLevels = [...progress.completedLevels];

    if (levelAllPassed && !alreadyDoneLvl) {
      completedLevels.push(levelId);
      xpEarned += level.completionXp;
      levelJustCompleted = true;
    }

    // Check world completion bonus
    const world = WORLDS.find((w) => w.id === level.worldId);
    if (
      levelJustCompleted &&
      world &&
      isWorldCompleted(world.id, completedLevels) &&
      !isWorldCompleted(world.id, progress.completedLevels)
    ) {
      xpEarned += world.bonusXp;
      pushToast({
        kind: 'world',
        title: `${world.code} Conquered!`,
        subtitle: `${world.title} bonus: +${world.bonusXp} XP`,
      });
    }

    if (levelJustCompleted) {
      playLevelUp();
    } else {
      playSuccess();
    }

    if (xpEarned > 0) {
      pushToast({
        kind: levelJustCompleted ? 'level' : 'xp',
        title: levelJustCompleted
          ? `Level ${String(levelId).padStart(2, '0')} Completed`
          : `Challenge Passed`,
        subtitle: `+${xpEarned} XP earned`,
      });
    }

    setProgress((prev) => {
      const updated: UserProgress = {
        ...prev,
        xp: prev.xp + xpEarned,
        completedChallenges,
        completedLevels,
      };
      return applyAchievementsAndNotify(updated);
    });

    return { levelJustCompleted, xpEarned };
  };

  const handleBugSolved = (bug: BugChallenge) => {
    if (progress.solvedBugs.includes(bug.id)) {
      playSuccess();
      return;
    }
    playSuccess();
    pushToast({
      kind: 'xp',
      title: `Bug Fixed: ${bug.title}`,
      subtitle: `+${bug.xp} XP earned`,
    });
    setProgress((prev) => {
      const updated: UserProgress = {
        ...prev,
        xp: prev.xp + bug.xp,
        solvedBugs: [...prev.solvedBugs, bug.id],
      };
      return applyAchievementsAndNotify(updated);
    });
  };

  const handleSaveProjectFiles = (files: ProjectFiles) => {
    setProgress((prev) => ({ ...prev, projectFiles: files }));
  };

  const handleProjectCompleted = () => {
    if (progress.projectCompleted) {
      playSuccess();
      return;
    }
    playLevelUp();
    const bonus = 150;
    pushToast({
      kind: 'world',
      title: 'Final Project Verified!',
      subtitle: `Level 24 Complete · +${bonus} XP`,
    });
    setProgress((prev) => {
      const completedLevels = prev.completedLevels.includes(24)
        ? prev.completedLevels
        : [...prev.completedLevels, 24];
      const updated: UserProgress = {
        ...prev,
        xp: prev.xp + bonus,
        completedLevels,
        projectCompleted: true,
      };
      return applyAchievementsAndNotify(updated);
    });
  };

  const handleSelectLevel = (levelId: number) => {
    if (levelId === 24) {
      setActiveView('project');
      return;
    }
    setActiveLevelId(levelId);
    setActiveView('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContinue = () => {
    const nextId = getNextRecommendedLevel(progress);
    handleSelectLevel(nextId);
  };

  const handleToggleUnlockPreview = () => {
    setProgress((prev) => ({
      ...prev,
      unlockedAllPreview: !prev.unlockedAllPreview,
    }));
  };

  const handleNavigate = (view: ViewId) => {
    if (view === 'map') setMapWorldFilter('all');
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#080F1D] text-[#F5F7FA]">
        <Navbar
          activeView={activeView}
          muted={muted}
          onToggleMute={handleToggleMute}
          onNavigate={handleNavigate}
          onContinue={handleContinue}
        />

        <main className="flex-1">
          {activeView === 'landing' && (
            <LandingView
              completedCount={progress.completedLevels.length}
              onStart={() => setActiveView('dashboard')}
              onOpenWorld={(worldId) => {
                setMapWorldFilter(worldId as WorldId);
                setActiveView('map');
              }}
              onNavigate={handleNavigate}
            />
          )}

          {activeView === 'dashboard' && (
            <DashboardView
              progress={progress}
              onStartLevel={handleSelectLevel}
              onNavigate={handleNavigate}
              onToggleUnlockPreview={handleToggleUnlockPreview}
            />
          )}

          {activeView === 'map' && (
            <WorldMapView
              progress={progress}
              initialWorldFilter={mapWorldFilter}
              onSelectLevel={handleSelectLevel}
              onToggleUnlockPreview={handleToggleUnlockPreview}
            />
          )}

          {activeView === 'studio' && (
            <CodingStudioView
              levelId={activeLevelId}
              progress={progress}
              onBack={() => setActiveView('map')}
              onSelectLevel={handleSelectLevel}
              onOpenVisualLab={(visId) => {
                setActiveVisualId(visId);
                setActiveView('lab');
              }}
              onOpenFinalProject={() => setActiveView('project')}
              onSaveCode={handleSaveCode}
              onChallengePassed={handleChallengePassed}
            />
          )}

          {activeView === 'lab' && (
            <VisualLabView initialVisualId={activeVisualId} />
          )}

          {activeView === 'bughunter' && (
            <BugHunterView
              progress={progress}
              onSaveCode={handleSaveCode}
              onBugSolved={handleBugSolved}
            />
          )}

          {activeView === 'project' && (
            <FinalProjectView
              initialFiles={progress.projectFiles}
              completed={progress.projectCompleted}
              onSaveFiles={handleSaveProjectFiles}
              onProjectCompleted={handleProjectCompleted}
            />
          )}
        </main>

        <footer className="border-t border-[#1E2D45] bg-[#060C18] py-6">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 text-xs text-[#8C9DB5] sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center overflow-hidden rounded bg-[#F7DF1E] p-0.5">
                <img
                  src="/assets/aistudio/soloAmtech_834568be.png"
                  alt="AMTECH logo"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </span>
              <span>AMTECH JavaScript World · Think. Code. Experiment. Conquer.</span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => handleNavigate('dashboard')}
                className="transition-colors hover:text-[#F5F7FA] cursor-pointer"
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('map')}
                className="transition-colors hover:text-[#F5F7FA] cursor-pointer"
              >
                World Map
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('lab')}
                className="transition-colors hover:text-[#F5F7FA] cursor-pointer"
              >
                Visual Lab
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('bughunter')}
                className="transition-colors hover:text-[#F5F7FA] cursor-pointer"
              >
                Bug Hunter
              </button>
            </div>
          </div>
        </footer>

        <RewardToasts toasts={toasts} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
