import { useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { ViewId } from '../types';

interface NavbarProps {
  activeView: ViewId;
  muted: boolean;
  onToggleMute: () => void;
  onNavigate: (view: ViewId) => void;
  onContinue: () => void;
}

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'map', label: 'World Map' },
  { id: 'lab', label: 'Visual Lab' },
  { id: 'bughunter', label: 'Bug Hunter' },
  { id: 'project', label: 'Final Project' },
];

export function Navbar({
  activeView,
  muted,
  onToggleMute,
  onNavigate,
  onContinue,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: ViewId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E2D45] bg-[#080F1D]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark with uploaded AMTECH logo */}
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-[0.06em] text-[#F5F7FA] transition-colors hover:text-[#F7DF1E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-md bg-[#F7DF1E] p-1">
            <img
              src="/assets/aistudio/soloAmtech_834568be.png"
              alt="AMTECH logo"
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </span>
          <span>AMTECH</span>
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              activeView === item.id ||
              (item.id === 'map' && activeView === 'studio');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#F7DF1E]'
                    : 'text-[#AAB6C8] hover:text-[#F5F7FA]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#F7DF1E]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Mute toggle + primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            data-sound-toggle="true"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors shrink-0 cursor-pointer ${
              muted
                ? 'border-[#1E2D45] text-[#6E809D] hover:border-[#2C4163] hover:text-[#AAB6C8]'
                : 'border-[#2C4163] text-[#F7DF1E] hover:border-[#F7DF1E]/70'
            }`}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onContinue();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#F7DF1E] px-4 py-2 text-xs font-semibold text-[#080F1D] transition-colors hover:bg-[#FFE838] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Continue Learning
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md border border-[#1E2D45] text-[#F5F7FA] hover:bg-[#111C2E] cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1E2D45] bg-[#0B1426] px-4 py-3">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                activeView === item.id ||
                (item.id === 'map' && activeView === 'studio');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B3A75]/40 text-[#F7DF1E]'
                      : 'text-[#AAB6C8] hover:bg-[#111C2E] hover:text-[#F5F7FA]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onContinue();
              }}
              className="mt-2 rounded-md bg-[#F7DF1E] px-4 py-2.5 text-center text-sm font-semibold text-[#080F1D] cursor-pointer"
            >
              Continue Learning
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
