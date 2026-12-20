import { AlertCircle, CheckCircle2, Terminal, XCircle } from 'lucide-react';
import { ExecutionResult } from '../types';

interface OutputConsoleProps {
  result: ExecutionResult | null;
  running?: boolean;
  onClear?: () => void;
}

export function OutputConsole({ result, running = false, onClear }: OutputConsoleProps) {
  return (
    <div className="flex min-h-[190px] flex-col overflow-hidden rounded-lg border border-[#1E2D45] bg-[#050A14]">
      <div className="flex items-center justify-between border-b border-[#1E2D45] bg-[#0B1424] px-3.5 py-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[#AAB6C8]">
          <Terminal size={13} />
          <span>Console Output</span>
          {result && (
            <span className="text-[#617492] tabular-nums">
              · {result.durationMs}ms
            </span>
          )}
        </div>
        {result && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-[#AAB6C8] transition-colors hover:text-[#F5F7FA] cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-3.5 font-mono text-[13px] leading-relaxed">
        {running && (
          <p className="text-[#F7DF1E]">Executing in isolated sandbox...</p>
        )}

        {!running && !result && (
          <p className="font-sans text-xs text-[#6E809D]">
            Click Run or Check Answer (Ctrl/Cmd + Enter) to see live output and test results.
          </p>
        )}

        {!running && result && (
          <>
            {/* Console log lines */}
            {result.logs.length > 0 && (
              <div className="space-y-1">
                {result.logs.map((entry, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2 whitespace-pre-wrap break-words ${
                      entry.type === 'error'
                        ? 'text-[#FF5C69]'
                        : entry.type === 'warn'
                        ? 'text-[#F7DF1E]'
                        : 'text-[#E5ECF6]'
                    }`}
                  >
                    <span className="select-none text-[#4E617D]">&gt;</span>
                    <span>{entry.text}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Runtime error */}
            {result.error && (
              <div className="flex items-start gap-2.5 rounded-md border border-[#FF5C69]/40 bg-[#FF5C69]/10 p-3 text-[#FFB3B9]">
                <AlertCircle size={15} className="mt-0.5 shrink-0 text-[#FF5C69]" />
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-xs font-semibold text-[#FF5C69]">
                    {result.timedOut ? 'Execution Timed Out' : 'Runtime Error'}
                  </p>
                  <p className="mt-0.5 break-words text-xs">{result.error}</p>
                </div>
              </div>
            )}

            {/* No console output info */}
            {!result.error && result.logs.length === 0 && (
              <p className="font-sans text-xs text-[#7E90AC]">
                Program finished with no console output.
              </p>
            )}

            {/* Automated test verification */}
            {result.testResults.length > 0 && (
              <div className="border-t border-[#162236] pt-3">
                <div className="mb-2 flex items-center justify-between font-sans text-xs">
                  <span className="font-semibold text-[#F5F7FA]">
                    Validation Checks
                  </span>
                  <span
                    className={`font-semibold tabular-nums ${
                      result.allPassed ? 'text-[#35C98A]' : 'text-[#FF5C69]'
                    }`}
                  >
                    {result.testResults.filter((t) => t.pass).length} /{' '}
                    {result.testResults.length} Passed
                  </span>
                </div>
                <div className="space-y-1.5 font-sans">
                  {result.testResults.map((t) => (
                    <div
                      key={t.id}
                      className={`flex items-start gap-2 rounded-md border px-2.5 py-2 text-xs ${
                        t.pass
                          ? 'border-[#35C98A]/30 bg-[#35C98A]/8 text-[#D8F8E8]'
                          : 'border-[#FF5C69]/30 bg-[#FF5C69]/8 text-[#FFD2D6]'
                      }`}
                    >
                      {t.pass ? (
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
                      <div className="min-w-0 flex-1">
                        <span className="font-medium">{t.label}</span>
                        <span className="ml-2 text-[11px] opacity-80">
                          {t.pass ? 'PASS' : 'FAIL'}
                        </span>
                        {!t.pass && (
                          <p className="mt-0.5 text-[11px] text-[#AAB6C8]">
                            {t.failHint}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
