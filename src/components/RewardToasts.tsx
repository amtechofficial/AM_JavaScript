import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, Globe, Sparkles, X } from 'lucide-react';
import { ToastNotice } from '../types';

interface RewardToastsProps {
  toasts: ToastNotice[];
  onDismiss: (id: string) => void;
}

export function RewardToasts({ toasts, onDismiss }: RewardToastsProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.kind === 'achievement'
              ? Award
              : toast.kind === 'world'
              ? Globe
              : toast.kind === 'level'
              ? CheckCircle2
              : Sparkles;
          const accent =
            toast.kind === 'achievement' || toast.kind === 'world'
              ? 'text-[#F7DF1E]'
              : 'text-[#35C98A]';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto flex items-start gap-3 rounded-lg border border-[#263855] bg-[#111C2E]/96 p-3.5 shadow-xl backdrop-blur-md"
            >
              <Icon size={18} className={`mt-0.5 shrink-0 ${accent}`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#F5F7FA]">
                  {toast.title}
                </p>
                {toast.subtitle && (
                  <p className="mt-0.5 text-xs text-[#AAB6C8]">
                    {toast.subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(toast.id)}
                className="rounded p-1 text-[#AAB6C8] transition-colors hover:text-[#F5F7FA] cursor-pointer"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
