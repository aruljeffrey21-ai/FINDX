import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Cpu,
  GitCompareArrows,
  Info,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { ItemMedia } from '../components/ItemMedia';
import { useFindx } from '../context/FindxContext';
import { AIMatch } from '../types';
import { compareReports } from '../utils/aiMatcher';

function SignalBar({ label, value, note }: { label: string; value: number; note?: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-300">
          {label}
          {note && <span className="ml-1.5 text-slate-500">{note}</span>}
        </span>
        <span className="font-mono font-semibold text-white tabular-nums">{value}%</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full accent-gradient transition-all duration-300"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function AIMatchingPage() {
  const { items, matches, selectedMatchId, navigate } = useFindx();
  const [minThreshold, setMinThreshold] = useState(55);
  const [activeMatch, setActiveMatch] = useState<AIMatch | null>(null);
  const [showCustomCompare, setShowCustomCompare] = useState(false);

  const lostItems = useMemo(() => items.filter((i) => i.type === 'lost'), [items]);
  const foundItems = useMemo(() => items.filter((i) => i.type === 'found'), [items]);

  const [customLostId, setCustomLostId] = useState(lostItems[0]?.id || '');
  const [customFoundId, setCustomFoundId] = useState(foundItems[0]?.id || '');

  useEffect(() => {
    if (lostItems.length > 0 && !lostItems.some((i) => i.id === customLostId)) {
      setCustomLostId(lostItems[0].id);
    }
  }, [lostItems, customLostId]);

  useEffect(() => {
    if (foundItems.length > 0 && !foundItems.some((i) => i.id === customFoundId)) {
      setCustomFoundId(foundItems[0].id);
    }
  }, [foundItems, customFoundId]);

  useEffect(() => {
    if (selectedMatchId) {
      const found = matches.find((m) => m.id === selectedMatchId);
      if (found) setActiveMatch(found);
    }
  }, [selectedMatchId, matches]);

  const visibleMatches = useMemo(
    () => matches.filter((m) => m.overallConfidence >= minThreshold),
    [matches, minThreshold]
  );

  const customMatchResult = useMemo(() => {
    const lost = lostItems.find((i) => i.id === customLostId);
    const found = foundItems.find((i) => i.id === customFoundId);
    if (!lost || !found) return null;
    return compareReports(lost, found);
  }, [lostItems, foundItems, customLostId, customFoundId]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-blue-400">Multi-Signal Matching Engine</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
            AI Smart Matching System
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
            Compares lost and found reports across visual features, item names, description
            keywords, category alignment, and date/location relevance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowCustomCompare((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>{showCustomCompare ? 'Hide Pair Tester' : 'Compare Custom Pair'}</span>
          </button>
        </div>
      </div>

      {/* Simulation Notice + Confidence Filter */}
      <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-blue-500/25 bg-blue-950/25 p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-blue-400" aria-hidden="true" />
          <div className="text-xs leading-relaxed text-slate-300">
            <strong className="text-white">Simulated AI Scoring (Frontend Demo):</strong>{' '}
            Image similarity is simulated from visual color/material attributes alongside live text
            tokenization, keyword overlap, category matching, and campus zone proximity.
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <label htmlFor="threshold-range" className="text-xs font-medium text-slate-300 whitespace-nowrap">
            Min Confidence: <strong className="font-mono text-white tabular-nums">{minThreshold}%</strong>
          </label>
          <input
            id="threshold-range"
            type="range"
            min={30}
            max={90}
            step={5}
            value={minThreshold}
            onChange={(e) => setMinThreshold(Number(e.target.value))}
            className="w-28 accent-blue-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Interactive Custom Pair Tester */}
      {showCustomCompare && (
        <section className="mt-6 rounded-2xl glass-surface p-6">
          <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-white">
                Interactive Pair Comparison Simulator
              </h2>
            </div>
            <span className="text-xs text-slate-400">Select any lost &amp; found pair</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="select-lost" className="block text-xs font-medium text-slate-300">
                Lost Report
              </label>
              <select
                id="select-lost"
                value={customLostId}
                onChange={(e) => setCustomLostId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
              >
                {lostItems.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} ({l.location} · {l.id})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="select-found" className="block text-xs font-medium text-slate-300">
                Found Report
              </label>
              <select
                id="select-found"
                value={customFoundId}
                onChange={(e) => setCustomFoundId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
              >
                {foundItems.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.location} · {f.id})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {customMatchResult && (
            <div className="mt-5 grid grid-cols-1 gap-6 border-t border-slate-800 pt-5 lg:grid-cols-12">
              <div className="lg:col-span-4 flex flex-col justify-center rounded-xl border border-slate-800 bg-slate-950/70 p-5">
                <div className="text-xs text-slate-400">Simulated AI Match Confidence</div>
                <div className="mt-1 font-display text-4xl font-bold accent-gradient-text tabular-nums">
                  {customMatchResult.overallConfidence}%
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {customMatchResult.explanation}
                </p>
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <SignalBar
                  label="Image Similarity"
                  note="(Simulated)"
                  value={customMatchResult.signals.imageSimilarity}
                />
                <SignalBar
                  label="Item Name Similarity"
                  value={customMatchResult.signals.nameSimilarity}
                />
                <SignalBar
                  label="Description Keyword Overlap"
                  value={customMatchResult.signals.descriptionSimilarity}
                />
                <SignalBar
                  label="Category Matching"
                  value={customMatchResult.signals.categoryMatch}
                />
                <SignalBar
                  label="Date & Location Relevance"
                  value={customMatchResult.signals.dateLocationRelevance}
                />
              </div>
            </div>
          )}
        </section>
      )}

      {/* Match Pairs List */}
      <div className="mt-8 space-y-6">
        {visibleMatches.length === 0 ? (
          <div className="rounded-2xl glass-surface p-10 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No matches above {minThreshold}% confidence
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Lower the confidence threshold slider to inspect weaker candidate pairs.
            </p>
          </div>
        ) : (
          visibleMatches.map((match) => (
            <article
              key={match.id}
              className="rounded-2xl glass-surface p-6 transition-colors hover:border-blue-500/40"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-2.5">
                  <GitCompareArrows className="h-4.5 w-4.5 text-blue-400" aria-hidden="true" />
                  <h2 className="font-display text-lg font-semibold text-white">
                    Lost {match.lostItem.name} ↔ Found {match.foundItem.name}
                  </h2>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <div className="text-[11px] font-medium text-slate-400">
                      Simulated AI Confidence
                    </div>
                    <div className="font-display text-2xl font-bold text-blue-400 tabular-nums">
                      {match.overallConfidence}%
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveMatch(match)}
                    className="inline-flex items-center gap-1.5 rounded-xl accent-gradient px-4 py-2.5 text-xs font-semibold text-white hover:opacity-95 whitespace-nowrap cursor-pointer"
                  >
                    <span>View Match</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Image Preview */}
                <div className="lg:col-span-3">
                  <div className="overflow-hidden rounded-xl border border-slate-800">
                    <ItemMedia
                      imageUrl={match.foundItem.imageUrl || match.lostItem.imageUrl}
                      name={match.foundItem.name}
                      category={match.foundItem.category}
                      className="aspect-[4/3] w-full"
                    />
                  </div>
                </div>

                {/* Lost & Found Side-by-Side Details */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5">
                  <div>
                    <div className="text-xs font-semibold text-amber-300">
                      Lost Report · <span className="font-mono">{match.lostItem.id}</span>
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-white">
                      {match.lostItem.name}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      {match.lostItem.location} · <span className="font-mono tabular-nums">{match.lostItem.date}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 line-clamp-3">
                      {match.lostItem.description}
                    </p>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-blue-300">
                      Found Report · <span className="font-mono">{match.foundItem.id}</span>
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-white">
                      {match.foundItem.name}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      {match.foundItem.location} · <span className="font-mono tabular-nums">{match.foundItem.date}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 line-clamp-3">
                      {match.foundItem.description}
                    </p>
                  </div>
                </div>

                {/* 5 Signal Breakdown */}
                <div className="space-y-2 border-t border-slate-800/80 pt-4 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <SignalBar
                    label="Image Similarity"
                    note="(Simulated)"
                    value={match.signals.imageSimilarity}
                  />
                  <SignalBar
                    label="Item Name Similarity"
                    value={match.signals.nameSimilarity}
                  />
                  <SignalBar
                    label="Description Keywords"
                    value={match.signals.descriptionSimilarity}
                  />
                  <SignalBar
                    label="Category Matching"
                    value={match.signals.categoryMatch}
                  />
                  <SignalBar
                    label="Date & Location Relevance"
                    value={match.signals.dateLocationRelevance}
                  />
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Match Detail Comparison Modal */}
      {activeMatch && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="match-modal-title"
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B132B] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-medium text-blue-400">
                  Simulated AI Match Breakdown · <span className="font-mono">{activeMatch.id}</span>
                </p>
                <h2 id="match-modal-title" className="mt-1 font-display text-2xl font-bold text-white">
                  {activeMatch.lostItem.name} ↔ {activeMatch.foundItem.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveMatch(null)}
                aria-label="Close match inspection dialog"
                className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <div className="text-xs font-semibold text-amber-300">
                  Lost Item ({activeMatch.lostItem.id})
                </div>
                <div className="mt-2 overflow-hidden rounded-lg">
                  <ItemMedia
                    imageUrl={activeMatch.lostItem.imageUrl}
                    name={activeMatch.lostItem.name}
                    category={activeMatch.lostItem.category}
                    className="aspect-[4/3] w-full"
                  />
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-white">
                  {activeMatch.lostItem.name}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {activeMatch.lostItem.location} · {activeMatch.lostItem.date}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {activeMatch.lostItem.description}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <div className="text-xs font-semibold text-blue-300">
                  Found Item ({activeMatch.foundItem.id})
                </div>
                <div className="mt-2 overflow-hidden rounded-lg">
                  <ItemMedia
                    imageUrl={activeMatch.foundItem.imageUrl}
                    name={activeMatch.foundItem.name}
                    category={activeMatch.foundItem.category}
                    className="aspect-[4/3] w-full"
                  />
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-white">
                  {activeMatch.foundItem.name}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {activeMatch.foundItem.location} · {activeMatch.foundItem.date}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {activeMatch.foundItem.description}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-white">
                  Overall Simulated AI Confidence
                </span>
                <span className="font-display text-2xl font-bold text-blue-400 tabular-nums">
                  {activeMatch.overallConfidence}%
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-300">{activeMatch.explanation}</p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <SignalBar
                  label="Image Similarity"
                  note="(Simulated)"
                  value={activeMatch.signals.imageSimilarity}
                />
                <SignalBar label="Item Name Similarity" value={activeMatch.signals.nameSimilarity} />
                <SignalBar
                  label="Description Keywords"
                  value={activeMatch.signals.descriptionSimilarity}
                />
                <SignalBar label="Category Match" value={activeMatch.signals.categoryMatch} />
                <SignalBar
                  label="Date & Location Relevance"
                  value={activeMatch.signals.dateLocationRelevance}
                />
              </div>

              {activeMatch.matchedKeywords.length > 0 && (
                <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400">
                  Matched Keywords:{' '}
                  <span className="font-mono text-slate-200">
                    {activeMatch.matchedKeywords.join(' · ')}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  const id = activeMatch.foundItem.id;
                  setActiveMatch(null);
                  navigate('item-details', { itemId: id });
                }}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Inspect Found Item Details
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = activeMatch.foundItem.id;
                  setActiveMatch(null);
                  navigate('claims', { claimItemId: id });
                }}
                className="rounded-xl accent-gradient px-5 py-2.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
              >
                Claim This Item
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
