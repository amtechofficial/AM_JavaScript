import React, { useMemo, useRef } from 'react';
import { Check, Lightbulb, Play, RotateCcw } from 'lucide-react';
import { highlightJS } from '../lib/syntaxHighlight';

interface CodeEditorProps {
  value: string;
  onChange: (next: string) => void;
  onRun?: () => void;
  onCheck?: () => void;
  onReset?: () => void;
  onHint?: () => void;
  running?: boolean;
  language?: 'js' | 'html' | 'css';
  fileLabel?: string;
  heightClass?: string;
  showHintBtn?: boolean;
  showCheckBtn?: boolean;
  checkLabel?: string;
}

export function CodeEditor({
  value,
  onChange,
  onRun,
  onCheck,
  onReset,
  onHint,
  running = false,
  language = 'js',
  fileLabel = 'script.js',
  heightClass = 'min-h-[260px] max-h-[420px]',
  showHintBtn = true,
  showCheckBtn = true,
  checkLabel = 'Check Answer',
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const lines = useMemo(() => value.split('\n'), [value]);
  const highlighted = useMemo(() => {
    if (language === 'js') return highlightJS(value);
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;') + (value.endsWith('\n') ? ' ' : '');
  }, [value, language]);

  const syncScroll = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    if (preRef.current) {
      preRef.current.scrollTop = ta.scrollTop;
      preRef.current.scrollLeft = ta.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = ta.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Cmd/Ctrl + Enter triggers Run or Check
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (onRun) onRun();
      else if (onCheck) onCheck();
      return;
    }

    const ta = e.currentTarget;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;

    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) {
        const before = value.slice(0, start);
        const lineStart = before.lastIndexOf('\n') + 1;
        if (value.slice(lineStart, lineStart + 2) === '  ') {
          const next = value.slice(0, lineStart) + value.slice(lineStart + 2);
          onChange(next);
          requestAnimationFrame(() => {
            ta.selectionStart = ta.selectionEnd = Math.max(lineStart, start - 2);
          });
        }
      } else {
        const next = value.slice(0, start) + '  ' + value.slice(end);
        onChange(next);
        requestAnimationFrame(() => {
          ta.selectionStart = ta.selectionEnd = start + 2;
        });
      }
      return;
    }

    if (e.key === 'Enter') {
      const before = value.slice(0, start);
      const lineStart = before.lastIndexOf('\n') + 1;
      const currentLine = before.slice(lineStart);
      const indentMatch = currentLine.match(/^\s*/);
      let indent = indentMatch ? indentMatch[0] : '';
      if (currentLine.trimEnd().endsWith('{')) {
        indent += '  ';
      }
      if (indent.length > 0) {
        e.preventDefault();
        const next = value.slice(0, start) + '\n' + indent + value.slice(end);
        onChange(next);
        requestAnimationFrame(() => {
          ta.selectionStart = ta.selectionEnd = start + 1 + indent.length;
        });
      }
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-[#1E2D45] bg-[#050A14]">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2D45] bg-[#0B1424] px-3.5 py-2">
        <span className="font-mono text-xs font-medium text-[#AAB6C8]">
          {fileLabel}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {showHintBtn && onHint && (
            <button
              type="button"
              onClick={onHint}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2D45] px-2.5 py-1.5 text-xs font-medium text-[#AAB6C8] transition-colors hover:border-[#2C4163] hover:text-[#F5F7FA] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lightbulb size={13} />
              Hint
            </button>
          )}
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2D45] px-2.5 py-1.5 text-xs font-medium text-[#AAB6C8] transition-colors hover:border-[#2C4163] hover:text-[#F5F7FA] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          )}
          {onRun && (
            <button
              type="button"
              onClick={onRun}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0B3A75] px-3 py-1.5 text-xs font-semibold text-[#F5F7FA] transition-colors hover:bg-[#0F4C99] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play size={13} />
              {running ? 'Running' : 'Run'}
            </button>
          )}
          {showCheckBtn && onCheck && (
            <button
              type="button"
              onClick={onCheck}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#F7DF1E] px-3 py-1.5 text-xs font-semibold text-[#080F1D] transition-colors hover:bg-[#FFE838] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Check size={13} />
              {checkLabel}
            </button>
          )}
        </div>
      </div>

      {/* Editor Surface */}
      <div className={`relative flex flex-1 overflow-hidden ${heightClass}`}>
        {/* Line Numbers Gutter */}
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="editor-layer select-none overflow-hidden border-r border-[#162236] bg-[#070D19] px-3 py-3 text-right text-[#4E617D] tabular-nums shrink-0"
          style={{ minWidth: '44px' }}
        >
          {lines.map((_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>

        {/* Highlight Backdrop + Editable Textarea */}
        <div className="relative flex-1 overflow-hidden">
          <pre
            ref={preRef}
            aria-hidden="true"
            className="editor-layer pointer-events-none absolute inset-0 m-0 overflow-hidden px-4 py-3 text-[#E5ECF6]"
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={syncScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            aria-label={`Code editor for ${fileLabel}`}
            className="editor-layer code-font relative z-10 h-full w-full resize-none overflow-auto bg-transparent px-4 py-3 text-transparent caret-[#F7DF1E] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
