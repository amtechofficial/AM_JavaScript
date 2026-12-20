import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Play,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  buildProjectPreviewDoc,
  verifyProjectInSandbox,
} from '../lib/sandbox';
import { playError, playRun } from '../lib/sound';
import { ProjectFiles, TestResult } from '../types';
import { CodeEditor } from './CodeEditor';

const DEFAULT_HTML = `<div class="app">
  <header class="header">
    <h1>AMTECH Tasks</h1>
    <p class="subtitle">Organize your coding sprint</p>
  </header>

  <form id="task-form" class="composer">
    <input id="task-input" type="text" placeholder="Add a new task..." />
    <button id="add-btn" type="submit">Add</button>
  </form>

  <div class="filters">
    <button type="button" data-filter="all" class="active">All</button>
    <button type="button" data-filter="active">Active</button>
    <button type="button" data-filter="completed">Completed</button>
  </div>

  <ul id="task-list"></ul>
</div>`;

const DEFAULT_CSS = `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #080f1d;
  color: #f5f7fa;
  padding: 20px;
}
.app {
  max-width: 460px;
  margin: 0 auto;
  background: #111c2e;
  border: 1px solid #1e2d45;
  border-radius: 12px;
  padding: 20px;
}
.header h1 { font-size: 20px; color: #f7df1e; }
.subtitle { font-size: 12px; color: #aab6c8; margin-top: 4px; }
.composer { display: flex; gap: 8px; margin-top: 16px; }
#task-input {
  flex: 1;
  background: #050a14;
  border: 1px solid #1e2d45;
  border-radius: 8px;
  padding: 9px 12px;
  color: #f5f7fa;
  font-size: 13px;
}
#add-btn {
  background: #f7df1e;
  color: #080f1d;
  border: none;
  border-radius: 8px;
  padding: 0 16px;
  font-weight: 700;
  cursor: pointer;
}
.filters { display: flex; gap: 6px; margin-top: 14px; }
.filters button {
  background: #0b1424;
  color: #aab6c8;
  border: 1px solid #1e2d45;
  border-radius: 6px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.filters button.active {
  background: #0b3a75;
  color: #f5f7fa;
  border-color: #2f69b3;
}
#task-list {
  list-style: none;
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
#task-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: #080f1d;
  border: 1px solid #1e2d45;
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 13px;
}
#task-list li.completed span {
  text-decoration: line-through;
  color: #6e809d;
}
.task-left { display: flex; align-items: center; gap: 8px; flex: 1; }
.delete-btn {
  background: transparent;
  color: #ff5c69;
  border: 1px solid rgba(255,92,105,0.35);
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 11px;
  cursor: pointer;
}`;

const STARTER_JS = `const STORAGE_KEY = "amtech_tasks";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { id: 1, title: "Review JavaScript fundamentals", completed: true },
  { id: 2, title: "Finish AMTECH Final Project", completed: false }
];
let currentFilter = "all";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const filterBtns = document.querySelectorAll("[data-filter]");

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";
  const visible = tasks.filter(task => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  visible.forEach(task => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const left = document.createElement("div");
    left.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      task.completed = !task.completed;
      saveTasks();
      render();
    });

    const span = document.createElement("span");
    span.textContent = task.title;

    left.appendChild(checkbox);
    left.appendChild(span);

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      render();
    });

    li.appendChild(left);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tasks.push({ id: Date.now(), title, completed: false });
  input.value = "";
  saveTasks();
  render();
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.getAttribute("data-filter");
    filterBtns.forEach(b => b.classList.toggle("active", b === btn));
    render();
  });
});

render();`;

interface FinalProjectViewProps {
  initialFiles?: ProjectFiles;
  completed: boolean;
  onSaveFiles: (files: ProjectFiles) => void;
  onProjectCompleted: () => void;
}

export function FinalProjectView({
  initialFiles,
  completed,
  onSaveFiles,
  onProjectCompleted,
}: FinalProjectViewProps) {
  const [files, setFiles] = useState<ProjectFiles>(
    initialFiles || {
      html: DEFAULT_HTML,
      css: DEFAULT_CSS,
      js: STARTER_JS,
    }
  );
  const [activeTab, setActiveTab] = useState<'js' | 'html' | 'css'>('js');
  const [previewKey, setPreviewKey] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const [results, setResults] = useState<TestResult[] | null>(null);

  const previewDoc = useMemo(() => buildProjectPreviewDoc(files), [files]);

  const updateFile = (lang: 'html' | 'css' | 'js', value: string) => {
    const next = { ...files, [lang]: value };
    setFiles(next);
    onSaveFiles(next);
  };

  const handleRunPreview = () => {
    setPreviewKey((k) => k + 1);
  };

  const handleVerify = async () => {
    playRun();
    setVerifying(true);
    const res = await verifyProjectInSandbox(files);
    setResults(res);
    setVerifying(false);
    if (res.length > 0 && res.every((r) => r.pass)) {
      onProjectCompleted();
    } else {
      playError();
    }
  };

  const handleReset = () => {
    const fresh = { html: DEFAULT_HTML, css: DEFAULT_CSS, js: STARTER_JS };
    setFiles(fresh);
    onSaveFiles(fresh);
    setResults(null);
    setPreviewKey((k) => k + 1);
  };

  const allPassed = Boolean(results && results.every((r) => r.pass));

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E2D45] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#F7DF1E]">
            World 03 · Level 24 Capstone Project
            {completed && <span className="ml-2 text-[#35C98A]">· Completed</span>}
          </p>
          <h1 className="mt-1 text-3xl font-bold text-[#F5F7FA]">
            Interactive Task Manager Application
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#AAB6C8]">
            Combine DOM manipulation, events, arrays, objects, filtering, and localStorage. Edit any file, experiment in the live preview, then run automated verification.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2D45] px-3.5 py-2 text-xs font-medium text-[#AAB6C8] hover:text-[#F5F7FA] cursor-pointer"
          >
            <RotateCcw size={13} />
            Reset starter
          </button>
          <button
            type="button"
            onClick={handleRunPreview}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#0B3A75] px-4 py-2 text-xs font-semibold text-[#F5F7FA] hover:bg-[#0F4C99] cursor-pointer"
          >
            <Play size={13} />
            Reload preview
          </button>
          <button
            type="button"
            onClick={handleVerify}
            disabled={verifying}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#F7DF1E] px-4 py-2 text-xs font-semibold text-[#080F1D] hover:bg-[#FFE838] disabled:opacity-60 cursor-pointer"
          >
            <Trophy size={13} />
            {verifying ? 'Verifying...' : 'Run Automated Tests'}
          </button>
        </div>
      </div>

      {/* Editor + Live Preview Grid */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <div className="flex items-center gap-1 rounded-md border border-[#1E2D45] bg-[#0B1424] p-1 w-fit">
            {([
              { id: 'js', label: 'app.js' },
              { id: 'html', label: 'index.html' },
              { id: 'css', label: 'styles.css' },
            ] as const).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`rounded px-3.5 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-[#F7DF1E] text-[#080F1D]'
                    : 'text-[#AAB6C8] hover:text-[#F5F7FA]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <CodeEditor
            value={files[activeTab]}
            onChange={(val) => updateFile(activeTab, val)}
            onRun={handleRunPreview}
            onCheck={handleVerify}
            language={activeTab}
            fileLabel={
              activeTab === 'js'
                ? 'app.js'
                : activeTab === 'html'
                ? 'index.html'
                : 'styles.css'
            }
            heightClass="min-h-[440px] max-h-[540px]"
            showHintBtn={false}
            checkLabel="Verify App"
          />
        </div>

        {/* Right Preview & Test Results */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-[#1E2D45] bg-[#050A14]">
            <div className="flex items-center justify-between border-b border-[#1E2D45] bg-[#0B1424] px-3.5 py-2 text-xs text-[#AAB6C8]">
              <span className="inline-flex items-center gap-1.5">
                <Eye size={13} />
                Live Sandboxed Preview
              </span>
              <span className="text-[11px] text-[#6E809D]">Isolated iframe</span>
            </div>
            <iframe
              key={previewKey}
              title="Task Manager Live Preview"
              sandbox="allow-scripts"
              srcDoc={previewDoc}
              className="h-[390px] w-full border-0 bg-[#080F1D]"
            />
          </div>

          {/* Requirements / Test Suite */}
          <div className="rounded-lg border border-[#1E2D45] bg-[#111C2E] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#F5F7FA]">
                Automated Verification Checklist
              </h2>
              {results && (
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    allPassed ? 'text-[#35C98A]' : 'text-[#FF5C69]'
                  }`}
                >
                  {results.filter((r) => r.pass).length} / {results.length} Passed
                </span>
              )}
            </div>

            {!results ? (
              <ul className="space-y-2 text-xs text-[#AAB6C8]">
                <li>• Add new tasks using #task-input and #add-btn</li>
                <li>• Mark tasks completed with a checkbox toggle</li>
                <li>• Delete tasks from the list using .delete-btn</li>
                <li>• Filter between All, Active, and Completed views</li>
                <li>• Persist tasks in localStorage as JSON</li>
              </ul>
            ) : (
              <div className="space-y-2">
                {results.map((r) => (
                  <div
                    key={r.id}
                    className={`flex items-start gap-2 rounded-md border px-3 py-2 text-xs ${
                      r.pass
                        ? 'border-[#35C98A]/30 bg-[#35C98A]/8 text-[#D8F8E8]'
                        : 'border-[#FF5C69]/30 bg-[#FF5C69]/8 text-[#FFD2D6]'
                    }`}
                  >
                    {r.pass ? (
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-[#35C98A]"
                      />
                    ) : (
                      <XCircle
                        size={14}
                        className="mt-0.5 shrink-0 text-[#FF5C69]"
                      />
                    )}
                    <div>
                      <span className="font-medium">{r.label}</span>
                      {!r.pass && (
                        <p className="mt-0.5 text-[11px] text-[#AAB6C8]">
                          {r.failHint}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
                {allPassed && (
                  <div className="mt-3 rounded-md border border-[#F7DF1E]/40 bg-[#F7DF1E]/10 px-3.5 py-2.5 text-center text-xs font-semibold text-[#F7DF1E]">
                    Capstone verified — JavaScript Champion unlocked!
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
