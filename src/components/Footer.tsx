import React from 'react';
import { useFindx } from '../context/FindxContext';

export function Footer() {
  const { navigate } = useFindx();

  return (
    <footer className="border-t border-slate-800/80 bg-[#050914] text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="font-display text-base font-bold tracking-tight text-white">FINDX</div>
          <p className="mt-1 text-xs text-slate-400">
            AI Smart Lost and Found System · Campus Recovery Project
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium" aria-label="Footer Navigation">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Dashboard
          </button>
          <button
            type="button"
            onClick={() => navigate('ai-matches')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            AI Matches
          </button>
          <button
            type="button"
            onClick={() => navigate('browse')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Browse
          </button>
          <button
            type="button"
            onClick={() => navigate('claims')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Claims
          </button>
          <button
            type="button"
            onClick={() => navigate('about')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            About
          </button>
        </nav>

        <div className="text-xs text-slate-500">
          Private contact data encrypted · Simulated AI demo
        </div>
      </div>
    </footer>
  );
}
