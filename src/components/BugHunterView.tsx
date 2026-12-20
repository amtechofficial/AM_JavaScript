import { useEffect, useState } from 'react';
import { Bug, CheckCircle2, Lightbulb } from 'lucide-react';
import { BUG_CHALLENGES } from '../data/bugChallenges';
import { executeInSandbox } from '../lib/sandbox';
import { playError, playRun } from '../lib/sound';
import { BugChallenge, ExecutionResult, UserProgress } from '../types';
import { CodeEditor } from './CodeEditor';
import { OutputConsole } from './OutputConsole';

interface BugHunterViewProps {
  progress: UserProgress;
  onSaveCode: (key: string, code: string) => void;
  onBugSolved: (bug: BugChallenge) => void;
}

export function BugHunterView({
  progress,
  onSaveCode,
  onBugSolved,
}: BugHunterViewProps) {
  const [filter, setFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [activeId, setActiveId] = useState(BUG_CHALLENGES[0].id);
  const [code, setCode] = useState(BUG_CHALLENGES[0].brokenCode);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [running, setRunning] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);

  const filtered =
    filter === 'all'
      ? BUG_CHALLENGES
      : BUG_CHALLENGES.filter((b) => b.level === filter);

  const activeBug =
    BUG_CHALLENGES.find((b) => b.id === activeId) || BUG_CHALLENGES[0];

  useEffect(() => {
    const saved = progress.savedCode[activeBug.id];
    setCode(saved !== undefined ? saved : activeBug.brokenCode);
    setResult(null);
    setHintsShown(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeBug.id]);

  const handleChange = (next: string) => {
    setCode(next);
    onSaveCode(activeBug.id, next);
  };

  const handleRun = async () => {
    playRun();
    setRunning(true);
    const res = await executeInSandbox(code, [], { isAsync: activeBug.isAsync });
    setResult(res);
    setRunning(false);
    if (res.error) playError();
  };

  const handleCheck = async () => {
    playRun();
    setRunning(true);
    const res = await executeInSandbox(code, activeBug.tests, {
      isAsync: activeBug.isAsync,
    });
    setResult(res);
    setRunning(false);

    if (res.allPassed) {
      onBugSolved(activeBug);
    } else {
      playError();
    }
  };

  const solved = progress.solvedBugs.includes(activeBug.id);

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E2D45] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#F7DF1E] tabular-nums">
            Debugging Arena · {progress.solvedBugs.length} / {BUG_CHALLENGES.length} Bugs Fixed
          </p>
          <h1 className="mt-1 text-3xl font-bold text-[#F5F7FA]">Bug Hunter</h1>
          <p className="mt-1.5 max-w-xl text-sm text-[#AAB6C8]">
            Diagnose broken JavaScript programs, repair the root cause, and pass the automated verification suite.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-md border border-[#1E2D45] bg-[#0B1424] p-1">
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setFilter(lv)}
              className={`rounded px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === lv
                  ? 'bg-[#F7DF1E] text-[#080F1D]'
                  : 'text-[#AAB6C8] hover:text-[#F5F7FA]'
              }`}
            >
              {lv}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Bug List */}
        <aside className="space-y-2 lg:col-span-4">
          {filtered.map((bug) => {
            const isActive = bug.id === activeBug.id;
            const isDone = progress.solvedBugs.includes(bug.id);
            return (
              <button
                key={bug.id}
                type="button"
                onClick={() => setActiveId(bug.id)}
                className={`flex w-full items-start justify-between gap-3 rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#F7DF1E] bg-[#111C2E]'
                    : 'border-[#1E2D45] bg-[#0B1424] hover:border-[#2C4163]'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium capitalize text-[#F7DF1E] tabular-nums">
                    {bug.level} · {bug.topic} · +{bug.xp} XP
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#F5F7FA]">
                    {bug.title}
                  </p>
                </div>
                {isDone ? (
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#35C98A]" />
                ) : (
                  <Bug size={16} className="mt-0.5 shrink-0 text-[#6E809D]" />
                )}
              </button>
            );
          })}
        </aside>

        {/* Active Debugging Workspace */}
        <div className="flex flex-col gap-4 lg:col-span-8">
          <div className="rounded-lg border border-[#1E2D45] bg-[#111C2E] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium capitalize text-[#F7DF1E]">
                {activeBug.level} · {activeBug.topic}
                {solved && <span className="ml-2 text-[#35C98A]">· Fixed</span>}
              </p>
              <button
                type="button"
                onClick={() =>
                  setHintsShown((prev) =>
                    Math.min(prev + 1, activeBug.hints.length)
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F7DF1E] hover:underline cursor-pointer"
              >
                <Lightbulb size={13} />
                {hintsShown === 0 ? 'Need a hint?' : 'Next hint'}
              </button>
            </div>
            <h2 className="mt-1 text-xl font-bold text-[#F5F7FA]">
              {activeBug.title}
            </h2>
            <p className="mt-2 text-sm text-[#C9D3E3]">{activeBug.description}</p>
            <p className="mt-3 font-mono text-xs text-[#8C9DB5]">
              Expected output:{' '}
              <span className="text-[#35C98A]">
                {activeBug.expectedOutput.replace(/\n/g, ' / ')}
              </span>
            </p>

            {hintsShown > 0 && (
              <div className="mt-4 space-y-2 border-t border-[#1E2D45] pt-3">
                {activeBug.hints.slice(0, hintsShown).map((h, i) => (
                  <p
                    key={i}
                    className="rounded-md border border-[#F7DF1E]/25 bg-[#F7DF1E]/6 px-3 py-2 text-xs text-[#F5F7FA]"
                  >
                    {h}
                  </p>
                ))}
              </div>
            )}

            {(solved || result?.allPassed) && (
              <div className="mt-4 rounded-md border border-[#35C98A]/35 bg-[#35C98A]/10 p-3.5">
                <p className="text-xs font-semibold text-[#35C98A]">
                  Root Cause Explanation
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#E5ECF6]">
                  {activeBug.explanation}
                </p>
              </div>
            )}
          </div>

          <CodeEditor
            value={code}
            onChange={handleChange}
            onRun={handleRun}
            onCheck={handleCheck}
            onReset={() => {
              setCode(activeBug.brokenCode);
              onSaveCode(activeBug.id, activeBug.brokenCode);
              setResult(null);
            }}
            onHint={() =>
              setHintsShown((prev) =>
                Math.min(prev + 1, activeBug.hints.length)
              )
            }
            running={running}
            fileLabel={`${activeBug.id}.js`}
            checkLabel="Verify Fix"
            heightClass="min-h-[250px] max-h-[360px]"
          />

          <OutputConsole
            result={result}
            running={running}
            onClear={() => setResult(null)}
          />
        </div>
      </div>
    </div>
  );
}
