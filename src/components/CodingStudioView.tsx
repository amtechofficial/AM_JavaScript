import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  FlaskConical,
  Lightbulb,
  Trophy,
} from 'lucide-react';
import { getLevelById } from '../data/levels';
import { executeInSandbox } from '../lib/sandbox';
import { playError, playRun } from '../lib/sound';
import { highlightJS } from '../lib/syntaxHighlight';
import {
  Challenge,
  ExecutionResult,
  UserProgress,
  VisualizationId,
} from '../types';
import { CodeEditor } from './CodeEditor';
import { OutputConsole } from './OutputConsole';

interface CodingStudioViewProps {
  levelId: number;
  progress: UserProgress;
  onBack: () => void;
  onSelectLevel: (levelId: number) => void;
  onOpenVisualLab: (visualId: VisualizationId) => void;
  onOpenFinalProject: () => void;
  onSaveCode: (challengeId: string, code: string) => void;
  onChallengePassed: (levelId: number, challenge: Challenge) => {
    levelJustCompleted: boolean;
    xpEarned: number;
  };
}

export function CodingStudioView({
  levelId,
  progress,
  onBack,
  onSelectLevel,
  onOpenVisualLab,
  onOpenFinalProject,
  onSaveCode,
  onChallengePassed,
}: CodingStudioViewProps) {
  const level = getLevelById(levelId);
  const [activeChallengeIdx, setActiveChallengeIdx] = useState(0);
  const [leftTab, setLeftTab] = useState<'mission' | 'concept' | 'solution'>('mission');
  const [code, setCode] = useState('');
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [running, setRunning] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [solutionUnlocked, setSolutionUnlocked] = useState(false);
  const [completionModal, setCompletionModal] = useState<{ xp: number } | null>(null);

  const challenge = level.challenges[activeChallengeIdx] || level.challenges[0];

  useEffect(() => {
    setActiveChallengeIdx(0);
    setLeftTab('mission');
    setResult(null);
    setHintsShown(0);
    setSolutionUnlocked(false);
    setCompletionModal(null);
  }, [levelId]);

  useEffect(() => {
    if (!challenge) return;
    const saved = progress.savedCode[challenge.id];
    setCode(saved !== undefined ? saved : challenge.starterCode);
    setResult(null);
    setHintsShown(0);
    setSolutionUnlocked(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge?.id]);

  if (level.isFinalProject) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <Trophy size={40} className="mx-auto text-[#F7DF1E]" />
        <h1 className="mt-4 text-3xl font-bold text-[#F5F7FA]">
          Level 24: Final Interactive Web Application
        </h1>
        <p className="mt-3 text-sm text-[#AAB6C8]">
          The capstone opens in its dedicated HTML/CSS/JS live preview studio with automated behavioral tests.
        </p>
        <button
          type="button"
          onClick={onOpenFinalProject}
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#F7DF1E] px-6 py-3 text-sm font-semibold text-[#080F1D] hover:bg-[#FFE838] cursor-pointer"
        >
          Open Final Project Lab
          <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  const handleCodeChange = (next: string) => {
    setCode(next);
    if (challenge) onSaveCode(challenge.id, next);
  };

  const handleRun = async () => {
    if (!challenge) return;
    playRun();
    setRunning(true);
    const res = await executeInSandbox(code, [], { isAsync: challenge.isAsync });
    setResult(res);
    setRunning(false);
    if (res.error) playError();
  };

  const handleCheck = async () => {
    if (!challenge) return;
    playRun();
    setRunning(true);
    const res = await executeInSandbox(code, challenge.tests, {
      isAsync: challenge.isAsync,
    });
    setResult(res);
    setRunning(false);

    if (res.allPassed) {
      const { levelJustCompleted, xpEarned } = onChallengePassed(level.id, challenge);
      if (levelJustCompleted) {
        setCompletionModal({ xp: xpEarned });
      }
    } else {
      playError();
    }
  };

  const handleReset = () => {
    if (!challenge) return;
    setCode(challenge.starterCode);
    onSaveCode(challenge.id, challenge.starterCode);
    setResult(null);
  };

  const handleHint = () => {
    if (!challenge) return;
    setLeftTab('mission');
    setHintsShown((prev) => Math.min(prev + 1, challenge.hints.length));
  };

  const isChallengeDone = (id: string) => progress.completedChallenges.includes(id);
  const allLevelDone = level.challenges.every((c) => isChallengeDone(c.id));

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
      {/* Studio Sub-header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E2D45] pb-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2D45] px-3 py-1.5 text-xs font-medium text-[#AAB6C8] transition-colors hover:text-[#F5F7FA] cursor-pointer"
          >
            <ArrowLeft size={14} />
            Map
          </button>
          <div>
            <p className="text-xs font-medium text-[#F7DF1E] tabular-nums">
              World 0{level.worldId} · Level {String(level.id).padStart(2, '0')}
              {allLevelDone && (
                <span className="ml-2 text-[#35C98A]">· Completed</span>
              )}
            </p>
            <h1 className="text-xl font-bold text-[#F5F7FA] sm:text-2xl">
              {level.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {level.visualId && (
            <button
              type="button"
              onClick={() => onOpenVisualLab(level.visualId!)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#263855] bg-[#111C2E] px-3 py-1.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#F7DF1E]/60 hover:text-[#F7DF1E] cursor-pointer"
            >
              <FlaskConical size={13} />
              Visual Lab
            </button>
          )}
          {level.id < 24 && (
            <button
              type="button"
              onClick={() =>
                level.id === 23 ? onOpenFinalProject() : onSelectLevel(level.id + 1)
              }
              className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2D45] px-3 py-1.5 text-xs font-medium text-[#AAB6C8] transition-colors hover:text-[#F5F7FA] cursor-pointer"
            >
              Next Level
              <ArrowRight size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Challenge Selector Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {level.challenges.map((ch, idx) => {
          const done = isChallengeDone(ch.id);
          const active = idx === activeChallengeIdx;
          const label =
            ch.difficulty.charAt(0).toUpperCase() + ch.difficulty.slice(1);
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setActiveChallengeIdx(idx)}
              className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'border-[#F7DF1E] bg-[#F7DF1E]/12 text-[#F7DF1E]'
                  : done
                  ? 'border-[#35C98A]/40 bg-[#111C2E] text-[#35C98A] hover:border-[#35C98A]'
                  : 'border-[#1E2D45] bg-[#111C2E] text-[#AAB6C8] hover:border-[#2C4163] hover:text-[#F5F7FA]'
              }`}
            >
              {done && <CheckCircle2 size={13} />}
              <span>
                {idx + 1}. {label}
              </span>
              <span className="text-[11px] opacity-75 tabular-nums">
                +{ch.xp} XP
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left Briefing Panel */}
        <div className="flex flex-col overflow-hidden rounded-lg border border-[#1E2D45] bg-[#111C2E] lg:col-span-5">
          <div className="flex border-b border-[#1E2D45] bg-[#0B1424]">
            {(['mission', 'concept', 'solution'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setLeftTab(tab)}
                className={`flex-1 py-2.5 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  leftTab === tab
                    ? 'border-b-2 border-[#F7DF1E] text-[#F7DF1E]'
                    : 'text-[#AAB6C8] hover:text-[#F5F7FA]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="space-y-5 p-5">
            {leftTab === 'mission' && challenge && (
              <>
                <div>
                  <p className="text-xs font-medium text-[#F7DF1E] capitalize">
                    {challenge.difficulty} Challenge · {challenge.xp} XP
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-[#F5F7FA]">
                    {challenge.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E5ECF6]">
                    {challenge.prompt}
                  </p>
                </div>

                <div className="border-t border-[#1E2D45] pt-4">
                  <p className="text-xs font-semibold text-[#AAB6C8]">
                    Real-World Scenario
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#8C9DB5]">
                    {level.scenario}
                  </p>
                </div>

                <div className="rounded-md border border-[#1E2D45] bg-[#050A14] p-3.5">
                  <p className="text-xs font-semibold text-[#AAB6C8]">
                    Expected Output
                  </p>
                  <pre className="mt-1.5 whitespace-pre-wrap font-mono text-xs text-[#35C98A]">
                    {challenge.expectedOutput}
                  </pre>
                </div>

                {/* Hints Section */}
                {hintsShown > 0 && (
                  <div className="space-y-2 border-t border-[#1E2D45] pt-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#F7DF1E]">
                      <Lightbulb size={13} />
                      Hints ({hintsShown} / {challenge.hints.length})
                    </p>
                    {challenge.hints.slice(0, hintsShown).map((h, i) => (
                      <p
                        key={i}
                        className="rounded-md border border-[#F7DF1E]/25 bg-[#F7DF1E]/6 px-3 py-2 text-xs leading-relaxed text-[#F5F7FA]"
                      >
                        {h}
                      </p>
                    ))}
                  </div>
                )}

                {hintsShown < challenge.hints.length && (
                  <button
                    type="button"
                    onClick={handleHint}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F7DF1E] hover:underline cursor-pointer"
                  >
                    <Lightbulb size={13} />
                    {hintsShown === 0 ? 'Reveal hint' : 'Reveal next hint'}
                  </button>
                )}

                {result?.allPassed && activeChallengeIdx < level.challenges.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveChallengeIdx((prev) => prev + 1)}
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#35C98A] px-4 py-2.5 text-xs font-semibold text-[#080F1D] transition-colors hover:bg-[#49DBA0] cursor-pointer"
                  >
                    Next Challenge
                    <ArrowRight size={14} />
                  </button>
                )}
              </>
            )}

            {leftTab === 'concept' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">
                    Concept Summary
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#C9D3E3]">
                    {level.concept.summary}
                  </p>
                </div>

                <div className="border-t border-[#1E2D45] pt-4">
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">
                    Real-Life Analogy
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#AAB6C8]">
                    {level.concept.analogy}
                  </p>
                </div>

                <div className="border-t border-[#1E2D45] pt-4">
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">
                    Practical Example
                  </h3>
                  <pre
                    className="mt-2 overflow-x-auto rounded-md border border-[#1E2D45] bg-[#050A14] p-3 font-mono text-xs leading-relaxed text-[#E5ECF6]"
                    dangerouslySetInnerHTML={{
                      __html: highlightJS(level.concept.exampleCode),
                    }}
                  />
                  <p className="mt-2 text-xs text-[#AAB6C8]">Output:</p>
                  <pre className="mt-1 rounded-md border border-[#1E2D45] bg-[#070D19] px-3 py-2 font-mono text-xs text-[#35C98A]">
                    {level.concept.exampleOutput}
                  </pre>
                </div>

                <div className="border-t border-[#1E2D45] pt-4">
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">
                    Why It Matters
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#AAB6C8]">
                    {level.concept.whyItMatters}
                  </p>
                </div>
              </div>
            )}

            {leftTab === 'solution' && challenge && (
              <div className="space-y-4">
                {!solutionUnlocked && !isChallengeDone(challenge.id) ? (
                  <div className="py-8 text-center">
                    <Eye size={28} className="mx-auto text-[#AAB6C8]" />
                    <p className="mt-3 text-sm font-medium text-[#F5F7FA]">
                      Give it a try before peeking
                    </p>
                    <p className="mt-1 text-xs text-[#AAB6C8]">
                      Writing and debugging the code yourself builds lasting memory.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSolutionUnlocked(true)}
                      className="mt-4 rounded-md border border-[#2C4163] px-4 py-2 text-xs font-medium text-[#F5F7FA] hover:border-[#F7DF1E] hover:text-[#F7DF1E] cursor-pointer"
                    >
                      Show reference solution
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F7FA]">
                        Reference Solution
                      </h3>
                      <pre
                        className="mt-2 overflow-x-auto rounded-md border border-[#1E2D45] bg-[#050A14] p-3 font-mono text-xs leading-relaxed text-[#E5ECF6]"
                        dangerouslySetInnerHTML={{
                          __html: highlightJS(challenge.solutionCode),
                        }}
                      />
                    </div>
                    <div className="border-t border-[#1E2D45] pt-3">
                      <h3 className="text-sm font-semibold text-[#F5F7FA]">
                        Why This Works
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#C9D3E3]">
                        {challenge.solutionExplanation}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCodeChange(challenge.solutionCode)}
                      className="rounded-md bg-[#0B3A75] px-4 py-2 text-xs font-semibold text-[#F5F7FA] hover:bg-[#0F4C99] cursor-pointer"
                    >
                      Load into editor
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Editor & Console */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <CodeEditor
            value={code}
            onChange={handleCodeChange}
            onRun={handleRun}
            onCheck={handleCheck}
            onReset={handleReset}
            onHint={handleHint}
            running={running}
            fileLabel={`level-${String(level.id).padStart(2, '0')}-${challenge?.difficulty}.js`}
            heightClass="min-h-[300px] max-h-[440px]"
          />
          <OutputConsole
            result={result}
            running={running}
            onClear={() => setResult(null)}
          />
        </div>
      </div>

      {/* Level Completion Celebration Modal */}
      <AnimatePresence>
        {completionModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040810]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md rounded-xl border border-[#F7DF1E]/40 bg-[#111C2E] p-7 text-center shadow-2xl"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F7DF1E]/15 text-[#F7DF1E]">
                <Trophy size={28} />
              </div>
              <p className="mt-4 text-xs font-semibold text-[#35C98A]">
                Level {String(level.id).padStart(2, '0')} Complete
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#F5F7FA]">
                {level.title}
              </h2>
              <p className="mt-2 text-sm text-[#AAB6C8]">
                Every challenge passed inside the sandbox. Next level unlocked!
              </p>
              <p className="mt-4 font-display text-3xl font-bold text-[#F7DF1E] tabular-nums">
                +{completionModal.xp} XP
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setCompletionModal(null)}
                  className="rounded-md border border-[#1E2D45] px-4 py-2.5 text-xs font-medium text-[#AAB6C8] hover:text-[#F5F7FA] cursor-pointer"
                >
                  Stay here
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCompletionModal(null);
                    if (level.id === 23) onOpenFinalProject();
                    else if (level.id < 24) onSelectLevel(level.id + 1);
                    else onBack();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#F7DF1E] px-5 py-2.5 text-xs font-semibold text-[#080F1D] hover:bg-[#FFE838] cursor-pointer"
                >
                  {level.id === 23 ? 'Open Final Project' : 'Next Level'}
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
