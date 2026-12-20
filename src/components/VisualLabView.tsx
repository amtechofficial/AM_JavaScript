import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { VisualizationId } from '../types';

interface LabStep {
  label: string;
  activeLine: number;
  note: string;
  state: Record<string, unknown>;
}

interface LabModule {
  id: VisualizationId;
  title: string;
  category: string;
  codeLines: string[];
  steps: LabStep[];
}

const LAB_MODULES: LabModule[] = [
  {
    id: 'memory',
    title: 'Variable Memory Representation',
    category: 'Foundations',
    codeLines: [
      'let score = 10;',
      'let backup = score;',
      'score = 25;',
      'console.log(score, backup);',
    ],
    steps: [
      {
        label: 'Allocate score',
        activeLine: 0,
        note: 'JavaScript allocates a named binding "score" pointing to primitive value 10.',
        state: { slots: [{ name: 'score', addr: '0x01', value: '10', changed: true }] },
      },
      {
        label: 'Copy value to backup',
        activeLine: 1,
        note: 'Primitives copy by value. "backup" gets its own independent copy of 10.',
        state: {
          slots: [
            { name: 'score', addr: '0x01', value: '10' },
            { name: 'backup', addr: '0x02', value: '10', changed: true },
          ],
        },
      },
      {
        label: 'Reassign score',
        activeLine: 2,
        note: 'Updating score to 25 changes ONLY slot 0x01. backup remains 10.',
        state: {
          slots: [
            { name: 'score', addr: '0x01', value: '25', changed: true },
            { name: 'backup', addr: '0x02', value: '10' },
          ],
        },
      },
      {
        label: 'Read both slots',
        activeLine: 3,
        note: 'Console prints "25 10" — proving primitives never share mutable memory.',
        state: {
          slots: [
            { name: 'score', addr: '0x01', value: '25' },
            { name: 'backup', addr: '0x02', value: '10' },
          ],
          output: '25 10',
        },
      },
    ],
  },
  {
    id: 'declarations',
    title: 'let, const, and var Comparison',
    category: 'Foundations',
    codeLines: [
      'if (true) {',
      '  var leaked = "visible";',
      '  let blockVar = "scoped";',
      '  const fixed = 42;',
      '}',
      'console.log(leaked); // works',
      'console.log(blockVar); // ReferenceError',
    ],
    steps: [
      {
        label: 'Enter if block',
        activeLine: 0,
        note: 'A new block scope opens inside the curly braces { ... }.',
        state: { activeScope: 'block', leaked: 'pending', blockVar: 'pending', fixed: 'pending' },
      },
      {
        label: 'Declare var',
        activeLine: 1,
        note: 'var ignores block scope and attaches itself to the enclosing function or global scope.',
        state: { activeScope: 'global', leaked: '"visible"', blockVar: '—', fixed: '—' },
      },
      {
        label: 'Declare let & const',
        activeLine: 2,
        note: 'let and const stay trapped safely inside the if block.',
        state: { activeScope: 'block', leaked: '"visible"', blockVar: '"scoped"', fixed: '42' },
      },
      {
        label: 'Exit block scope',
        activeLine: 5,
        note: 'Block scope is destroyed. leaked survives outside; blockVar and fixed cannot leak.',
        state: { activeScope: 'global', leaked: '"visible"', blockVar: 'DESTROYED', fixed: 'DESTROYED' },
      },
    ],
  },
  {
    id: 'datatypes',
    title: 'Data Types Explorer',
    category: 'Foundations',
    codeLines: [
      'const a = "AMTECH"; // string',
      'const b = 2026;     // number',
      'const c = true;     // boolean',
      'const d = null;     // empty on purpose',
      'let e;              // undefined',
      'const f = { id: 1 }; // object',
    ],
    steps: [
      { label: 'String primitive', activeLine: 0, note: 'Text wrapped in quotes. typeof returns "string".', state: { idx: 0 } },
      { label: 'Number primitive', activeLine: 1, note: 'Integers and floats share one number type. typeof returns "number".', state: { idx: 1 } },
      { label: 'Boolean primitive', activeLine: 2, note: 'Logical truth values: true or false.', state: { idx: 2 } },
      { label: 'Null (explicit empty)', activeLine: 3, note: 'Intentional absence of value. Check with === null (typeof quirk returns "object").', state: { idx: 3 } },
      { label: 'Undefined (unassigned)', activeLine: 4, note: 'Default value given to declared variables with no assignment yet.', state: { idx: 4 } },
      { label: 'Object (reference)', activeLine: 5, note: 'Structured collections stored by reference in heap memory.', state: { idx: 5 } },
    ],
  },
  {
    id: 'conditionals',
    title: 'Conditional Execution Flow',
    category: 'Foundations',
    codeLines: [
      'const score = 82;',
      'if (score >= 90) {',
      '  grade = "A";',
      '} else if (score >= 75) {',
      '  grade = "B";',
      '} else {',
      '  grade = "C";',
      '}',
    ],
    steps: [
      { label: 'Initialize score', activeLine: 0, note: 'score holds 82. Engine prepares to test conditions top-down.', state: { branch: 'start' } },
      { label: 'Check score >= 90', activeLine: 1, note: '82 >= 90 is FALSE — skip the A branch completely.', state: { branch: 'checkA' } },
      { label: 'Check score >= 75', activeLine: 3, note: '82 >= 75 is TRUE — enter the B branch!', state: { branch: 'checkB' } },
      { label: 'Execute grade = "B"', activeLine: 4, note: 'Assigns "B" and immediately exits the entire if/else chain (else is skipped).', state: { branch: 'doneB' } },
    ],
  },
  {
    id: 'loops',
    title: 'for and while Loop Execution',
    category: 'Foundations',
    codeLines: [
      'const nums = [4, 7, 2, 9];',
      'let sum = 0;',
      'for (let i = 0; i < nums.length; i++) {',
      '  sum += nums[i];',
      '}',
      'console.log(sum); // 22',
    ],
    steps: [
      { label: 'Initialize i = 0', activeLine: 2, note: 'Loop starts at index 0. Condition 0 < 4 is TRUE.', state: { i: 0, sum: 0, phase: 'init' } },
      { label: 'Iteration 0: +4', activeLine: 3, note: 'Reads nums[0] = 4. sum becomes 4. Increment i -> 1.', state: { i: 0, sum: 4, phase: 'exec' } },
      { label: 'Iteration 1: +7', activeLine: 3, note: '1 < 4 is TRUE. Reads nums[1] = 7. sum becomes 11. Increment i -> 2.', state: { i: 1, sum: 11, phase: 'exec' } },
      { label: 'Iteration 2: +2', activeLine: 3, note: '2 < 4 is TRUE. Reads nums[2] = 2. sum becomes 13. Increment i -> 3.', state: { i: 2, sum: 13, phase: 'exec' } },
      { label: 'Iteration 3: +9', activeLine: 3, note: '3 < 4 is TRUE. Reads nums[3] = 9. sum becomes 22. Increment i -> 4.', state: { i: 3, sum: 22, phase: 'exec' } },
      { label: 'Condition fails (4 < 4)', activeLine: 5, note: 'Loop terminates! Console outputs final sum: 22.', state: { i: 4, sum: 22, phase: 'done' } },
    ],
  },
  {
    id: 'callstack',
    title: 'Function Calls & Call Stack',
    category: 'Foundations',
    codeLines: [
      'function add(a, b) { return a + b; }',
      'function average(x, y) {',
      '  return add(x, y) / 2;',
      '}',
      'const result = average(10, 20);',
    ],
    steps: [
      { label: 'Global Frame', activeLine: 4, note: 'Script starts running inside the bottom Global Execution Context.', state: { stack: ['global()'] } },
      { label: 'Push average(10, 20)', activeLine: 1, note: 'Calling average() pushes a new frame onto the top of the LIFO Call Stack.', state: { stack: ['global()', 'average(10, 20)'] } },
      { label: 'Push add(10, 20)', activeLine: 0, note: 'average() calls add(), pushing another frame on top.', state: { stack: ['global()', 'average(10, 20)', 'add(10, 20)'] } },
      { label: 'Pop add -> returns 30', activeLine: 2, note: 'add() returns 30 and pops off the stack. Control resumes in average().', state: { stack: ['global()', 'average(10, 20)'], note2: 'return 30' } },
      { label: 'Pop average -> returns 15', activeLine: 4, note: 'average() returns 15 and pops off. result now stores 15.', state: { stack: ['global()'], note2: 'result = 15' } },
    ],
  },
  {
    id: 'arrays',
    title: 'Array Indexing & Manipulation',
    category: 'Logic & Mastery',
    codeLines: [
      'const queue = ["HTML", "CSS"];',
      'queue.push("JS");',
      'queue.push("DOM");',
      'const removed = queue.pop();',
      'console.log(queue[1]);',
    ],
    steps: [
      { label: 'Initial Array', activeLine: 0, note: 'Two elements sit at indices 0 and 1.', state: { items: ['HTML', 'CSS'], highlight: -1 } },
      { label: 'push("JS")', activeLine: 1, note: 'Appends "JS" at index 2. Length becomes 3.', state: { items: ['HTML', 'CSS', 'JS'], highlight: 2 } },
      { label: 'push("DOM")', activeLine: 2, note: 'Appends "DOM" at index 3. Length becomes 4.', state: { items: ['HTML', 'CSS', 'JS', 'DOM'], highlight: 3 } },
      { label: 'pop() removes last', activeLine: 3, note: 'Removes and returns "DOM" from the end. Length drops back to 3.', state: { items: ['HTML', 'CSS', 'JS'], highlight: -1, removed: 'DOM' } },
      { label: 'Access queue[1]', activeLine: 4, note: 'Zero-based indexing returns "CSS" (the second element).', state: { items: ['HTML', 'CSS', 'JS'], highlight: 1 } },
    ],
  },
  {
    id: 'objects',
    title: 'Object Key-Value Representation',
    category: 'Logic & Mastery',
    codeLines: [
      'const student = {',
      '  name: "Riya",',
      '  xp: 120,',
      '  active: true',
      '};',
      'student.xp += 50;',
      'student.track = "JS";',
    ],
    steps: [
      { label: 'Create object', activeLine: 0, note: 'Keys map directly to values inside a single heap object.', state: { pairs: [['name', '"Riya"'], ['xp', '120'], ['active', 'true']], changed: '' } },
      { label: 'Update xp', activeLine: 5, note: 'Dot notation mutates the existing xp key from 120 to 170.', state: { pairs: [['name', '"Riya"'], ['xp', '170'], ['active', 'true']], changed: 'xp' } },
      { label: 'Add track key', activeLine: 6, note: 'Assigning a new key dynamically extends the object.', state: { pairs: [['name', '"Riya"'], ['xp', '170'], ['active', 'true'], ['track', '"JS"']], changed: 'track' } },
    ],
  },
  {
    id: 'hof',
    title: 'map, filter, and reduce Pipeline',
    category: 'Logic & Mastery',
    codeLines: [
      'const nums = [1, 2, 3, 4, 5];',
      'const evens = nums.filter(n => n % 2 === 0);',
      'const doubled = evens.map(n => n * 2);',
      'const total = doubled.reduce((a, b) => a + b, 0);',
    ],
    steps: [
      { label: 'Input array', activeLine: 0, note: 'Start with 5 raw values.', state: { stage: 0 } },
      { label: '.filter(even)', activeLine: 1, note: 'Keeps only elements passing the test: [2, 4].', state: { stage: 1 } },
      { label: '.map(x * 2)', activeLine: 2, note: 'Transforms each kept element 1-for-1: [4, 8].', state: { stage: 2 } },
      { label: '.reduce(sum)', activeLine: 3, note: 'Folds the array into a single accumulated value: 12.', state: { stage: 3 } },
    ],
  },
  {
    id: 'dom',
    title: 'DOM Tree Manipulation',
    category: 'Logic & Mastery',
    codeLines: [
      'const title = document.getElementById("title");',
      'title.textContent = "AMTECH Ready";',
      'const li = document.createElement("li");',
      'li.textContent = "New Task";',
      'list.appendChild(li);',
    ],
    steps: [
      { label: 'Initial DOM Tree', activeLine: 0, note: 'Browser parses HTML into nested nodes: body -> card -> h1, ul.', state: { updatedTitle: false, hasNewLi: false } },
      { label: 'Change h1 text', activeLine: 1, note: 'Updating textContent repaints the heading instantly without reloading.', state: { updatedTitle: true, hasNewLi: false } },
      { label: 'Create detached <li>', activeLine: 2, note: 'createElement builds a node in memory — not visible yet until mounted.', state: { updatedTitle: true, hasNewLi: false, detached: true } },
      { label: 'appendChild(li)', activeLine: 4, note: 'Attaches the <li> into #list so it renders live in the page tree.', state: { updatedTitle: true, hasNewLi: true } },
    ],
  },
  {
    id: 'bubbling',
    title: 'Event Bubbling Simulator',
    category: 'Logic & Mastery',
    codeLines: [
      'btn.addEventListener("click", logChild);',
      'card.addEventListener("click", logParent);',
      'document.addEventListener("click", logDoc);',
      '// User clicks <button id="btn">!',
    ],
    steps: [
      { label: 'Click starts at target', activeLine: 3, note: 'Browser dispatches click directly on the innermost <button>.', state: { active: 'none' } },
      { label: '1. Fires on #btn', activeLine: 0, note: 'Target listener runs first.', state: { active: 'btn' } },
      { label: '2. Bubbles to #card', activeLine: 1, note: 'Event rises to the parent container #card and triggers its listener.', state: { active: 'card' } },
      { label: '3. Bubbles to document', activeLine: 2, note: 'Finally reaches document root unless stopped with e.stopPropagation().', state: { active: 'doc' } },
    ],
  },
  {
    id: 'promises',
    title: 'Promise Lifecycle',
    category: 'JavaScript Beyond',
    codeLines: [
      'const task = new Promise((resolve, reject) => {',
      '  // async operation in progress...',
      '  if (ok) resolve("Data Ready");',
      '  else reject("Failed");',
      '});',
      'task.then(onFulfilled).catch(onRejected);',
    ],
    steps: [
      { label: 'Pending', activeLine: 1, note: 'Promise starts in PENDING state while async work runs.', state: { phase: 'pending' } },
      { label: 'Fulfilled (Resolved)', activeLine: 2, note: 'Calling resolve() locks the Promise as FULFILLED forever and runs .then().', state: { phase: 'fulfilled' } },
      { label: 'Rejected (Error Path)', activeLine: 3, note: 'Alternatively, calling reject() transitions to REJECTED and jumps to .catch().', state: { phase: 'rejected' } },
    ],
  },
  {
    id: 'asyncawait',
    title: 'Async/Await Execution',
    category: 'JavaScript Beyond',
    codeLines: [
      'console.log("1. Start");',
      'async function fetchData() {',
      '  const res = await fetch("/api/student");',
      '  console.log("3. Got:", res.name);',
      '}',
      'fetchData();',
      'console.log("2. Continues immediately!");',
    ],
    steps: [
      { label: 'Run sync line 1', activeLine: 0, note: 'Logs "1. Start" on the main Call Stack.', state: { logs: ['1. Start'], status: 'Running sync' } },
      { label: 'Hit await — pause function', activeLine: 2, note: 'fetchData() starts the request and yields control so the UI never freezes.', state: { logs: ['1. Start'], status: 'Awaiting network' } },
      { label: 'Main thread keeps going', activeLine: 6, note: 'Line 7 runs RIGHT AWAY and logs "2. Continues immediately!".', state: { logs: ['1. Start', '2. Continues immediately!'], status: 'Awaiting network' } },
      { label: 'Promise resolves — resume', activeLine: 3, note: 'Microtask resumes fetchData() right after await and logs "3. Got: Aarav Patel".', state: { logs: ['1. Start', '2. Continues immediately!', '3. Got: Aarav Patel'], status: 'Complete' } },
    ],
  },
];

interface VisualLabViewProps {
  initialVisualId?: VisualizationId;
}

export function VisualLabView({ initialVisualId = 'loops' }: VisualLabViewProps) {
  const [activeId, setActiveId] = useState<VisualizationId>(initialVisualId);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const module = LAB_MODULES.find((m) => m.id === activeId) || LAB_MODULES[0];
  const step = module.steps[stepIdx] || module.steps[0];

  useEffect(() => {
    setActiveId(initialVisualId);
    setStepIdx(0);
    setPlaying(false);
  }, [initialVisualId]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= module.steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, module.steps.length - 1));
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, module.steps.length]);

  const selectModule = (id: VisualizationId) => {
    setActiveId(id);
    setStepIdx(0);
    setPlaying(false);
  };

  const renderStage = () => {
    const s = step.state;
    switch (module.id) {
      case 'memory': {
        const slots = (s.slots as { name: string; addr: string; value: string; changed?: boolean }[]) || [];
        return (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {slots.map((slot) => (
                <motion.div
                  key={slot.name}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`rounded-lg border p-5 ${
                    slot.changed
                      ? 'border-[#F7DF1E] bg-[#F7DF1E]/10'
                      : 'border-[#1E2D45] bg-[#0B1424]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[#8C9DB5]">
                    <span>{slot.name}</span>
                    <span>{slot.addr}</span>
                  </div>
                  <p className="mt-3 font-mono text-3xl font-bold text-[#F5F7FA] tabular-nums">
                    {slot.value}
                  </p>
                </motion.div>
              ))}
            </div>
            {Boolean(s.output) && (
              <div className="rounded-md border border-[#35C98A]/40 bg-[#35C98A]/10 px-4 py-2.5 font-mono text-sm text-[#35C98A]">
                Output: {String(s.output)}
              </div>
            )}
          </div>
        );
      }

      case 'declarations':
        return (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={`rounded-lg border p-5 ${s.activeScope === 'global' ? 'border-[#F7DF1E]' : 'border-[#1E2D45]'} bg-[#0B1424]`}>
              <p className="text-xs font-semibold text-[#F7DF1E]">Global / Function Scope</p>
              <div className="mt-3 font-mono text-sm text-[#F5F7FA]">
                leaked: <span className="text-[#35C98A]">{String(s.leaked)}</span>
              </div>
            </div>
            <div className={`rounded-lg border p-5 ${s.activeScope === 'block' ? 'border-[#F7DF1E]' : 'border-[#1E2D45]'} bg-[#080F1D]`}>
              <p className="text-xs font-semibold text-[#7CC4FA]">if Block Scope {'{ }'}</p>
              <div className="mt-3 space-y-1.5 font-mono text-sm">
                <div>blockVar: <span className={s.blockVar === 'DESTROYED' ? 'text-[#FF5C69]' : 'text-[#F5F7FA]'}>{String(s.blockVar)}</span></div>
                <div>fixed: <span className={s.fixed === 'DESTROYED' ? 'text-[#FF5C69]' : 'text-[#F5F7FA]'}>{String(s.fixed)}</span></div>
              </div>
            </div>
          </div>
        );

      case 'datatypes': {
        const types = [
          { name: 'string', val: '"AMTECH"', kind: 'Primitive' },
          { name: 'number', val: '2026', kind: 'Primitive' },
          { name: 'boolean', val: 'true', kind: 'Primitive' },
          { name: 'null', val: 'null', kind: 'Primitive (typeof "object")' },
          { name: 'undefined', val: 'undefined', kind: 'Primitive' },
          { name: 'object', val: '{ id: 1 }', kind: 'Reference' },
        ];
        return (
          <div className="grid gap-3 sm:grid-cols-3">
            {types.map((t, i) => (
              <div
                key={t.name}
                className={`rounded-lg border p-4 transition-colors ${
                  s.idx === i
                    ? 'border-[#F7DF1E] bg-[#F7DF1E]/10'
                    : 'border-[#1E2D45] bg-[#0B1424] opacity-65'
                }`}
              >
                <p className="font-mono text-xs text-[#F7DF1E]">{t.name}</p>
                <p className="mt-2 font-mono text-base font-bold text-[#F5F7FA]">{t.val}</p>
                <p className="mt-1 text-[11px] text-[#8C9DB5]">{t.kind}</p>
              </div>
            ))}
          </div>
        );
      }

      case 'conditionals':
        return (
          <div className="flex flex-col items-center gap-3">
            {[
              { id: 'start', text: 'score = 82' },
              { id: 'checkA', text: 'score >= 90 ?  -> FALSE (skip "A")' },
              { id: 'checkB', text: 'score >= 75 ?  -> TRUE (enter "B")' },
              { id: 'doneB', text: 'grade = "B" (exit ladder)' },
            ].map((node) => {
              const active = s.branch === node.id;
              return (
                <div
                  key={node.id}
                  className={`w-full max-w-md rounded-lg border px-5 py-3.5 text-center font-mono text-sm transition-colors ${
                    active
                      ? node.id === 'checkA'
                        ? 'border-[#FF5C69] bg-[#FF5C69]/12 text-[#FFD2D6]'
                        : node.id === 'doneB' || node.id === 'checkB'
                        ? 'border-[#35C98A] bg-[#35C98A]/12 text-[#D8F8E8]'
                        : 'border-[#F7DF1E] bg-[#F7DF1E]/12 text-[#F7DF1E]'
                      : 'border-[#1E2D45] bg-[#0B1424] text-[#8C9DB5]'
                  }`}
                >
                  {node.text}
                </div>
              );
            })}
          </div>
        );

      case 'loops': {
        const nums = [4, 7, 2, 9];
        const iVal = Number(s.i ?? 0);
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-3">
              {nums.map((n, idx) => (
                <motion.div
                  key={idx}
                  animate={{ scale: iVal === idx && s.phase !== 'done' ? 1.06 : 1 }}
                  className={`rounded-lg border p-4 text-center ${
                    iVal === idx && s.phase !== 'done'
                      ? 'border-[#F7DF1E] bg-[#F7DF1E]/15'
                      : idx < iVal
                      ? 'border-[#35C98A]/45 bg-[#35C98A]/10'
                      : 'border-[#1E2D45] bg-[#0B1424]'
                  }`}
                >
                  <p className="font-mono text-[11px] text-[#8C9DB5]">index {idx}</p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#F5F7FA] tabular-nums">{n}</p>
                </motion.div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#1E2D45] bg-[#0B1424] px-5 py-4 font-mono text-sm">
              <span>i = <strong className="text-[#F7DF1E] tabular-nums">{iVal}</strong></span>
              <span>condition (i &lt; 4): <strong className={iVal < 4 ? 'text-[#35C98A]' : 'text-[#FF5C69]'}>{String(iVal < 4)}</strong></span>
              <span>sum = <strong className="text-[#35C98A] tabular-nums">{String(s.sum)}</strong></span>
            </div>
          </div>
        );
      }

      case 'callstack': {
        const stack = (s.stack as string[]) || [];
        return (
          <div className="flex flex-col items-center">
            <div className="flex min-h-[210px] w-full max-w-sm flex-col-reverse gap-2.5 rounded-lg border border-[#1E2D45] bg-[#070D19] p-4">
              {stack.map((frame, i) => (
                <motion.div
                  key={frame}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-md border px-4 py-3 text-center font-mono text-sm ${
                    i === stack.length - 1
                      ? 'border-[#F7DF1E] bg-[#F7DF1E]/15 text-[#F7DF1E]'
                      : 'border-[#263855] bg-[#111C2E] text-[#F5F7FA]'
                  }`}
                >
                  {frame}
                </motion.div>
              ))}
            </div>
            {Boolean(s.note2) && (
              <p className="mt-3 font-mono text-xs text-[#35C98A]">{String(s.note2)}</p>
            )}
          </div>
        );
      }

      case 'arrays': {
        const items = (s.items as string[]) || [];
        const hi = Number(s.highlight ?? -1);
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              {items.map((item, idx) => (
                <motion.div
                  key={`${item}-${idx}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`min-w-[88px] rounded-lg border px-4 py-4 text-center ${
                    hi === idx
                      ? 'border-[#F7DF1E] bg-[#F7DF1E]/15'
                      : 'border-[#1E2D45] bg-[#0B1424]'
                  }`}
                >
                  <p className="font-mono text-[11px] text-[#8C9DB5]">[{idx}]</p>
                  <p className="mt-1 font-mono text-sm font-bold text-[#F5F7FA]">"{item}"</p>
                </motion.div>
              ))}
            </div>
            {Boolean(s.removed) && (
              <p className="font-mono text-xs text-[#FF5C69]">
                Popped value: "{String(s.removed)}"
              </p>
            )}
          </div>
        );
      }

      case 'objects': {
        const pairs = (s.pairs as [string, string][]) || [];
        return (
          <div className="space-y-2 rounded-lg border border-[#1E2D45] bg-[#0B1424] p-5 font-mono text-sm">
            <p className="text-[#8C9DB5]">{'{'}</p>
            {pairs.map(([k, v]) => (
              <div
                key={k}
                className={`flex items-center justify-between rounded px-3 py-2 ${
                  s.changed === k ? 'bg-[#F7DF1E]/12 text-[#F7DF1E]' : 'text-[#F5F7FA]'
                }`}
              >
                <span className="text-[#7CC4FA]">{k}:</span>
                <span className="text-[#96E0B4]">{v}</span>
              </div>
            ))}
            <p className="text-[#8C9DB5]">{'}'}</p>
          </div>
        );
      }

      case 'hof': {
        const stage = Number(s.stage ?? 0);
        const rows = [
          { name: 'Input', vals: '[1, 2, 3, 4, 5]' },
          { name: '.filter(even)', vals: '[2, 4]' },
          { name: '.map(×2)', vals: '[4, 8]' },
          { name: '.reduce(+)', vals: '12' },
        ];
        return (
          <div className="space-y-2.5">
            {rows.map((r, i) => (
              <div
                key={r.name}
                className={`flex items-center justify-between rounded-lg border px-5 py-3.5 font-mono text-sm transition-colors ${
                  i === stage
                    ? 'border-[#F7DF1E] bg-[#F7DF1E]/12 text-[#F7DF1E]'
                    : i < stage
                    ? 'border-[#35C98A]/40 bg-[#35C98A]/8 text-[#D8F8E8]'
                    : 'border-[#1E2D45] bg-[#0B1424] text-[#6E809D]'
                }`}
              >
                <span>{r.name}</span>
                <span className="font-bold">{r.vals}</span>
              </div>
            ))}
          </div>
        );
      }

      case 'dom':
        return (
          <div className="space-y-3 rounded-lg border border-[#1E2D45] bg-[#070D19] p-5 font-mono text-xs">
            <div className="rounded border border-[#263855] bg-[#111C2E] px-3 py-2 text-[#F5F7FA]">
              &lt;body&gt;
            </div>
            <div className="ml-6 space-y-2">
              <div className={`rounded border px-3 py-2 ${s.updatedTitle ? 'border-[#35C98A] bg-[#35C98A]/10 text-[#35C98A]' : 'border-[#263855] bg-[#0B1424] text-[#AAB6C8]'}`}>
                &lt;h1 id="title"&gt;{s.updatedTitle ? 'AMTECH Ready' : 'Welcome'}&lt;/h1&gt;
              </div>
              <div className="rounded border border-[#263855] bg-[#0B1424] px-3 py-2 text-[#AAB6C8]">
                &lt;ul id="list"&gt;
                {Boolean(s.hasNewLi) && (
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-5 mt-2 rounded border border-[#F7DF1E] bg-[#F7DF1E]/12 px-3 py-1.5 text-[#F7DF1E]"
                  >
                    &lt;li&gt;New Task&lt;/li&gt;
                  </motion.div>
                )}
              </div>
              {Boolean(s.detached) && (
                <div className="rounded border border-dashed border-[#F7DF1E]/60 px-3 py-2 text-[#F7DF1E]">
                  In memory (detached): &lt;li&gt;New Task&lt;/li&gt;
                </div>
              )}
            </div>
          </div>
        );

      case 'bubbling':
        return (
          <div
            className={`rounded-xl border-2 p-6 transition-colors ${
              s.active === 'doc' ? 'border-[#F7DF1E] bg-[#F7DF1E]/10' : 'border-[#1E2D45] bg-[#070D19]'
            }`}
          >
            <p className="font-mono text-xs text-[#AAB6C8]">3. document</p>
            <div
              className={`mt-3 rounded-lg border-2 p-6 transition-colors ${
                s.active === 'card' ? 'border-[#F7DF1E] bg-[#F7DF1E]/12' : 'border-[#263855] bg-[#0B1424]'
              }`}
            >
              <p className="font-mono text-xs text-[#AAB6C8]">2. #card (parent)</p>
              <div
                className={`mt-4 rounded-md border-2 px-5 py-3 text-center font-mono text-sm font-semibold transition-colors ${
                  s.active === 'btn'
                    ? 'border-[#35C98A] bg-[#35C98A]/18 text-[#35C98A]'
                    : 'border-[#0B3A75] bg-[#111C2E] text-[#F5F7FA]'
                }`}
              >
                1. #btn (clicked target)
              </div>
            </div>
          </div>
        );

      case 'promises':
        return (
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { id: 'pending', title: 'Pending', desc: 'Waiting for async work', cls: 'border-[#F7DF1E] bg-[#F7DF1E]/12 text-[#F7DF1E]' },
              { id: 'fulfilled', title: 'Fulfilled', desc: 'resolve() -> .then()', cls: 'border-[#35C98A] bg-[#35C98A]/12 text-[#35C98A]' },
              { id: 'rejected', title: 'Rejected', desc: 'reject() -> .catch()', cls: 'border-[#FF5C69] bg-[#FF5C69]/12 text-[#FF5C69]' },
            ].map((st) => (
              <div
                key={st.id}
                className={`rounded-lg border p-5 text-center transition-colors ${
                  s.phase === st.id ? st.cls : 'border-[#1E2D45] bg-[#0B1424] text-[#6E809D]'
                }`}
              >
                <p className="text-base font-bold">{st.title}</p>
                <p className="mt-1.5 text-xs">{st.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'asyncawait': {
        const logs = (s.logs as string[]) || [];
        return (
          <div className="space-y-4">
            <div className="rounded-md border border-[#1E2D45] bg-[#0B1424] px-4 py-2.5 text-xs font-medium text-[#F7DF1E]">
              Engine state: {String(s.status)}
            </div>
            <div className="min-h-[120px] space-y-1.5 rounded-lg border border-[#1E2D45] bg-[#050A14] p-4 font-mono text-sm">
              {logs.map((l, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-[#35C98A]"
                >
                  &gt; {l}
                </motion.p>
              ))}
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="border-b border-[#1E2D45] pb-5">
        <h1 className="text-3xl font-bold text-[#F5F7FA]">Visual Learning Lab</h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#AAB6C8]">
          Step through 13 interactive simulations to see exactly how JavaScript manages memory, loops, the call stack, the DOM, and async execution.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Sidebar Selector */}
        <aside className="flex max-h-[600px] flex-col gap-1 overflow-y-auto rounded-lg border border-[#1E2D45] bg-[#111C2E] p-3 lg:col-span-3">
          {LAB_MODULES.map((m, idx) => {
            const active = m.id === activeId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => selectModule(m.id)}
                className={`rounded-md px-3 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B3A75] text-[#F7DF1E]'
                    : 'text-[#AAB6C8] hover:bg-[#0B1424] hover:text-[#F5F7FA]'
                }`}
              >
                <span className="mr-2 font-mono opacity-70 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {m.title}
              </button>
            );
          })}
        </aside>

        {/* Main Interactive Stage */}
        <div className="flex flex-col gap-5 lg:col-span-9">
          <div className="rounded-lg border border-[#1E2D45] bg-[#111C2E] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E2D45] pb-4">
              <div>
                <p className="text-xs font-medium text-[#F7DF1E]">{module.category}</p>
                <h2 className="mt-0.5 text-xl font-bold text-[#F5F7FA]">
                  {module.title}
                </h2>
              </div>
              <span className="text-xs font-medium text-[#AAB6C8] tabular-nums">
                Step {stepIdx + 1} / {module.steps.length}
              </span>
            </div>

            {/* Stage Canvas + Code Sync */}
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-7">
                {renderStage()}
              </div>

              <div className="overflow-hidden rounded-lg border border-[#1E2D45] bg-[#050A14] lg:col-span-5">
                <div className="border-b border-[#1E2D45] bg-[#0B1424] px-3.5 py-2 font-mono text-xs text-[#AAB6C8]">
                  Synchronized Code
                </div>
                <div className="py-2 font-mono text-xs leading-7">
                  {module.codeLines.map((line, idx) => (
                    <div
                      key={idx}
                      className={`px-3.5 whitespace-pre ${
                        step.activeLine === idx
                          ? 'bg-[#F7DF1E]/15 text-[#F7DF1E]'
                          : 'text-[#C9D3E3]'
                      }`}
                    >
                      <span className="mr-3 inline-block w-4 select-none text-right text-[#4E617D] tabular-nums">
                        {idx + 1}
                      </span>
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Explanation Callout */}
            <div className="mt-6 rounded-md border border-[#263855] bg-[#0B1424] px-4 py-3.5">
              <p className="text-xs font-semibold text-[#F7DF1E]">{step.label}</p>
              <p className="mt-1 text-sm text-[#E5ECF6]">{step.note}</p>
            </div>

            {/* Playback Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setStepIdx((prev) => Math.max(0, prev - 1));
                  }}
                  disabled={stepIdx === 0}
                  className="inline-flex items-center gap-1 rounded-md border border-[#1E2D45] px-3 py-2 text-xs font-medium text-[#F5F7FA] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft size={14} />
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx >= module.steps.length - 1) setStepIdx(0);
                    setPlaying((p) => !p);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#F7DF1E] px-4 py-2 text-xs font-semibold text-[#080F1D] hover:bg-[#FFE838] cursor-pointer"
                >
                  {playing ? <Pause size={14} /> : <Play size={14} />}
                  {playing ? 'Pause' : stepIdx >= module.steps.length - 1 ? 'Replay' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setStepIdx((prev) => Math.min(module.steps.length - 1, prev + 1));
                  }}
                  disabled={stepIdx >= module.steps.length - 1}
                  className="inline-flex items-center gap-1 rounded-md border border-[#1E2D45] px-3 py-2 text-xs font-medium text-[#F5F7FA] disabled:opacity-40 cursor-pointer"
                >
                  Step Forward
                  <ChevronRight size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(0);
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2D45] px-3 py-2 text-xs font-medium text-[#AAB6C8] hover:text-[#F5F7FA] cursor-pointer"
              >
                <RotateCcw size={13} />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
