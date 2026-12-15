import React from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useFindx } from '../context/FindxContext';

export function AboutPage() {
  const { navigate, resetDemoData } = useFindx();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-800/80 pb-8">
        <p className="text-xs font-medium text-blue-400">About the Project</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
          Replacing fragmented campus lost-and-found boxes with intelligent matching
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
          FINDX is a college software engineering project built to modernize how universities and
          public venues log, match, verify, and return misplaced belongings.
        </p>
      </div>

      {/* Problem vs Solution */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        <section className="rounded-2xl glass-surface p-7">
          <p className="font-mono text-xs font-semibold text-amber-300">01. The Problem</p>
          <h2 className="mt-2 font-display text-xl font-semibold text-white">
            Why Traditional Lost &amp; Found Fails
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
            <li>
              <strong className="text-white">Disconnected Physical Desks:</strong> Items turned in
              at the Engineering Block rarely appear in Main Library or Sports Complex logbooks.
            </li>
            <li>
              <strong className="text-white">Manual Searching Overhead:</strong> Students must
              visit multiple buildings in person and describe items repeatedly to busy desk staff.
            </li>
            <li>
              <strong className="text-white">Privacy &amp; Fraud Risks:</strong> Posting lost item
              notices in public group chats exposes phone numbers and allows false claims.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl glass-surface p-7">
          <p className="font-mono text-xs font-semibold text-blue-400">02. The FINDX Solution</p>
          <h2 className="mt-2 font-display text-xl font-semibold text-white">
            Centralized, AI-Assisted Recovery
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
            <li>
              <strong className="text-white">Unified Digital Registry:</strong> Every lost and
              found report across all campus zones enters one searchable workspace.
            </li>
            <li>
              <strong className="text-white">Multi-Signal AI Scoring:</strong> Automatically
              cross-checks visual attributes, item titles, description keywords, categories, and
              building proximity.
            </li>
            <li>
              <strong className="text-white">Blind Ownership Verification:</strong> Private contact
              details stay hidden while owners prove ownership through hidden item specifics.
            </li>
          </ul>
        </section>
      </div>

      {/* AI Matching Architecture */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-slate-900">
        <p className="font-mono text-xs font-semibold text-blue-700">03. Matching Methodology</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
          How FINDX Computes Simulated AI Confidence
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          In this frontend demonstration, FINDX combines five weighted signals to rank candidate
          matches between lost and found reports:
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-200 pt-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="font-mono text-xs font-semibold text-blue-700">24% Weight</div>
            <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
              Image Similarity (Simulated)
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Simulates visual embedding similarity using color, material, and object-type tags
              extracted from uploaded item attributes.
            </p>
          </div>

          <div>
            <div className="font-mono text-xs font-semibold text-blue-700">28% Weight</div>
            <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
              Item Name Similarity
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Compares normalized title tokens and partial word matches (e.g., &ldquo;black
              wallet&rdquo; vs &ldquo;black leather wallet&rdquo;).
            </p>
          </div>

          <div>
            <div className="font-mono text-xs font-semibold text-blue-700">22% Weight</div>
            <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
              Description Keywords
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Measures keyword overlap across brands, textures, compartments, and distinctive marks.
            </p>
          </div>

          <div>
            <div className="font-mono text-xs font-semibold text-violet-700">14% Weight</div>
            <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
              Category Matching
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Prioritizes exact category alignment while penalizing unrelated object classes.
            </p>
          </div>

          <div>
            <div className="font-mono text-xs font-semibold text-violet-700">12% Weight</div>
            <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
              Date &amp; Location Relevance
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Scores chronological validity (found date on or after lost date) and campus zone
              distance.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Actions */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl glass-surface p-6">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">
            Explore the Live Prototype
          </h3>
          <p className="text-xs text-slate-400">
            Test submitting a new report or reset sample records back to defaults.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Sample Data</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('ai-matches')}
            className="inline-flex items-center gap-1.5 rounded-xl accent-gradient px-5 py-2.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
          >
            <span>Open AI Matches</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
