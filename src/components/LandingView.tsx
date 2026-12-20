import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Play } from 'lucide-react';
import { HERO_IMAGE, WORLDS } from '../data/worlds';
import { executeInSandbox } from '../lib/sandbox';
import { playError, playRun } from '../lib/sound';
import { ConsoleEntry, ViewId } from '../types';
import { highlightJS } from '../lib/syntaxHighlight';

interface LandingViewProps {
  onStart: () => void;
  onOpenWorld: (worldId: number) => void;
  onNavigate: (view: ViewId) => void;
  completedCount: number;
}

const DEMO_CODE = `const learner = "Future JS Dev";
const skills = ["Logic", "DOM", "Async"];

console.log(\`Welcome, \${learner}!\`);
console.log("Worlds ready:", skills.join(" → "));`;

export function LandingView({
  onStart,
  onOpenWorld,
  onNavigate,
  completedCount,
}: LandingViewProps) {
  const [demoCode, setDemoCode] = useState(DEMO_CODE);
  const [demoLogs, setDemoLogs] = useState<ConsoleEntry[]>([]);
  const [running, setRunning] = useState(false);

  const runDemo = async () => {
    playRun();
    setRunning(true);
    const res = await executeInSandbox(demoCode, []);
    setDemoLogs(
      res.error
        ? [...res.logs, { type: 'error', text: res.error }]
        : res.logs
    );
    if (res.error) playError();
    setRunning(false);
  };

  return (
    <div className="min-h-[calc(100vh-64px)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#1E2D45]">
        <img
          src={HERO_IMAGE}
          alt="AMTECH JavaScript World architectural studio"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080F1D] via-[#080F1D]/92 to-[#080F1D]/72"
        />

        <div className="relative mx-auto grid max-w-[1440px] items-stretch gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-md bg-[#F7DF1E] p-1">
                <img
                  src="/assets/aistudio/soloAmtech_834568be.png"
                  alt="AMTECH logo"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </span>
              <p className="text-sm font-medium tracking-[0.04em] text-[#F7DF1E]">
                AMTECH JavaScript World
              </p>
            </div>
            <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.5rem]">
              Think. Code. Experiment. Conquer.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#AAB6C8]">
              This is not a video course where you passively watch someone else
              write code. Solve 24 progressive JavaScript levels inside a live
              sandboxed editor, animate execution in the Visual Lab, and hunt
              real bugs until the language clicks.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center gap-2 rounded-md bg-[#F7DF1E] px-6 py-3 text-sm font-semibold text-[#080F1D] transition-colors hover:bg-[#FFE838] cursor-pointer"
              >
                {completedCount > 0 ? 'Continue Arena' : 'Enter the Arena'}
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('lab')}
                className="inline-flex items-center gap-2 rounded-md border border-[#2C4163] bg-[#0B1424]/80 px-5 py-3 text-sm font-medium text-[#F5F7FA] transition-colors hover:border-[#F7DF1E]/60 hover:text-[#F7DF1E] cursor-pointer"
              >
                Explore Visual Lab
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#1E2D45] pt-6 text-xs text-[#AAB6C8] tabular-nums">
              <span>24 coding levels</span>
              <span aria-hidden="true">·</span>
              <span>13 interactive visualizations</span>
              <span aria-hidden="true">·</span>
              <span>9 debugging missions</span>
              <span aria-hidden="true">·</span>
              <span>1 live task app capstone</span>
            </div>
          </motion.div>

          {/* Right Live Interactive Sandbox Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="overflow-hidden rounded-lg border border-[#263855] bg-[#050A14] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#1E2D45] bg-[#0B1424] px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono text-xs text-[#AAB6C8]">
                  <Code2 size={14} className="text-[#F7DF1E]" />
                  <span>Try JavaScript live</span>
                </div>
                <button
                  type="button"
                  onClick={runDemo}
                  disabled={running}
                  className="inline-flex items-center gap-1.5 rounded bg-[#F7DF1E] px-3 py-1 text-xs font-semibold text-[#080F1D] transition-colors hover:bg-[#FFE838] cursor-pointer"
                >
                  <Play size={12} />
                  {running ? 'Running' : 'Run Code'}
                </button>
              </div>
              <div className="relative h-48 overflow-hidden border-b border-[#1E2D45]">
                <pre
                  aria-hidden="true"
                  className="editor-layer pointer-events-none absolute inset-0 m-0 overflow-hidden px-4 py-3 text-[#E5ECF6]"
                  dangerouslySetInnerHTML={{ __html: highlightJS(demoCode) }}
                />
                <textarea
                  value={demoCode}
                  onChange={(e) => setDemoCode(e.target.value)}
                  spellCheck={false}
                  aria-label="Try live JavaScript editor"
                  className="editor-layer code-font relative z-10 h-full w-full resize-none bg-transparent px-4 py-3 text-transparent caret-[#F7DF1E] focus:outline-none"
                />
              </div>
              <div className="min-h-[78px] bg-[#070D19] px-4 py-3 font-mono text-xs">
                {demoLogs.length === 0 ? (
                  <p className="font-sans text-[#6E809D]">
                    Edit the snippet above and click Run Code to execute in a sandboxed iframe.
                  </p>
                ) : (
                  <div className="space-y-1">
                    {demoLogs.map((l, i) => (
                      <div
                        key={i}
                        className={
                          l.type === 'error'
                            ? 'text-[#FF5C69]'
                            : 'text-[#35C98A]'
                        }
                      >
                        &gt; {l.text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Three Worlds Overview */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
              Three Worlds. Twenty-Four Missions.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#AAB6C8]">
              Progress step by step from your very first console.log() to async APIs, closures, and shipping a persistent task manager.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="text-sm font-medium text-[#F7DF1E] transition-colors hover:underline cursor-pointer"
          >
            View full world map
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {WORLDS.map((world) => (
            <button
              key={world.id}
              type="button"
              onClick={() => onOpenWorld(world.id)}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#1E2D45] bg-[#111C2E] text-left transition-colors hover:border-[#F7DF1E]/50 cursor-pointer"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#080F1D]">
                <img
                  src={world.image}
                  alt={world.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111C2E] via-transparent to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium text-[#F7DF1E] tabular-nums">
                  {world.code} · Levels {world.levelRange[0]}–{world.levelRange[1]}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#F5F7FA]">
                  {world.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#AAB6C8]">
                  {world.description}
                </p>
                <div className="mt-auto flex items-center justify-between pt-5 text-xs font-medium text-[#F5F7FA] group-hover:text-[#F7DF1E]">
                  <span>Open world</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
