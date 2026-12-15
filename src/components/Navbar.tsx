import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, PlusCircle, SearchCheck, X } from 'lucide-react';
import { useFindx } from '../context/FindxContext';
import { PageRoute } from '../types';

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Dashboard', route: 'dashboard' },
  { label: 'AI Matches', route: 'ai-matches' },
  { label: 'Browse', route: 'browse' },
  { label: 'Claims', route: 'claims' },
  { label: 'About', route: 'about' },
];

export function Navbar() {
  const { route, navigate } = useFindx();
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportMenuOpen, setReportMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: PointerEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setReportMenuOpen(false);
      }
    }
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, []);

  const handleNav = (next: PageRoute) => {
    setMenuOpen(false);
    setReportMenuOpen(false);
    navigate(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060B18]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md px-1 py-0.5 cursor-pointer"
          aria-label="FINDX Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg accent-gradient text-white shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4.5 w-4.5"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
              <path d="M11 8v6" />
              <path d="M8 11h6" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            FINDX
          </span>
        </button>

        {/* Zone 2: Single-line nav links */}
        <nav
          className="hidden md:flex items-center gap-4 lg:gap-7 text-sm font-medium"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              route === item.route ||
              (item.route === 'browse' && route === 'item-details');
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full accent-gradient" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative hidden sm:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setReportMenuOpen((prev) => !prev)}
              aria-expanded={reportMenuOpen}
              className="inline-flex items-center gap-2 rounded-lg accent-gradient px-4 py-2 text-xs font-semibold text-white transition-transform duration-150 hover:opacity-95 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>Report Item</span>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {reportMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl glass-surface p-1.5 shadow-2xl">
                <button
                  type="button"
                  onClick={() => handleNav('report-lost')}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-slate-200 hover:bg-slate-800/80 hover:text-white transition-colors cursor-pointer"
                >
                  <PlusCircle className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>Report Lost Item</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('report-found')}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-slate-200 hover:bg-slate-800/80 hover:text-white transition-colors cursor-pointer"
                >
                  <SearchCheck className="h-4 w-4 text-violet-400 shrink-0" aria-hidden="true" />
                  <span>Report Found Item</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-200 hover:text-white min-h-[40px] min-w-[40px] cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-slate-800/80 bg-[#080F20] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  route === item.route ? 'bg-slate-800 text-white' : 'text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => handleNav('report-lost')}
                className="rounded-lg accent-gradient px-3 py-2.5 text-xs font-semibold text-white text-center"
              >
                Report Lost
              </button>
              <button
                type="button"
                onClick={() => handleNav('report-found')}
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs font-semibold text-white text-center"
              >
                Report Found
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
