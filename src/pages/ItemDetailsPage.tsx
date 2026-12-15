import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  GitCompareArrows,
  Lock,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { ItemMedia } from '../components/ItemMedia';
import { ItemStatusLabel, ItemTypeLabel } from '../components/StatusIndicator';
import { useFindx } from '../context/FindxContext';

export function ItemDetailsPage() {
  const { items, matches, selectedItemId, navigate } = useFindx();

  const item = items.find((i) => i.id === selectedItemId) || items[0];

  if (!item) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="font-display text-xl text-white">Item not found</p>
        <button
          type="button"
          onClick={() => navigate('browse')}
          className="mt-4 rounded-xl accent-gradient px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
        >
          Back to Browse
        </button>
      </div>
    );
  }

  const relatedMatches = matches.filter(
    (m) => m.lostItem.id === item.id || m.foundItem.id === item.id
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navigate('browse')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to All Reports</span>
      </button>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Image */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
            <ItemMedia
              imageUrl={item.imageUrl}
              name={item.name}
              category={item.category}
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>

        {/* Right Details */}
        <div className="flex flex-col justify-between rounded-2xl glass-surface p-6 sm:p-8 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <ItemTypeLabel type={item.type} />
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <ItemStatusLabel status={item.status} />
              </div>
              <span className="font-mono text-xs text-slate-400">{item.id}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
              {item.name}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.description}</p>

            {/* Structured Report Metadata */}
            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-400">Category</dt>
                <dd className="mt-1 text-sm font-medium text-white">{item.category}</dd>
              </div>

              <div>
                <dt className="text-xs text-slate-400">
                  {item.type === 'lost' ? 'Date Lost' : 'Date Found'}
                </dt>
                <dd className="mt-1 flex items-center gap-1.5 font-mono text-sm font-medium text-white tabular-nums">
                  <Calendar className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>{item.date}</span>
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-400">Campus Location</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                  <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>
                    {item.location}
                    {item.locationDetail ? ` (${item.locationDetail})` : ''}
                  </span>
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-400">
                  {item.type === 'found' ? 'Custody / Drop-off Desk' : 'Report Custody'}
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">
                  {item.dropoffPoint || 'Verified Campus Security Network'}
                </dd>
              </div>
            </dl>

            {/* Privacy Shield Notice */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-slate-400">
                <strong className="text-slate-200">Reporter privacy protected:</strong> Personal
                email addresses and phone numbers are never displayed publicly. Ownership must be
                verified through the claim system.
              </p>
            </div>
          </div>

          {/* Primary Action */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-6">
            {item.status !== 'Recovered' ? (
              <button
                type="button"
                onClick={() => navigate('claims', { claimItemId: item.id })}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl accent-gradient px-6 py-3 text-sm font-semibold text-white hover:opacity-95 whitespace-nowrap cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Claim Item</span>
              </button>
            ) : (
              <div className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-6 py-3 text-sm font-semibold text-emerald-300">
                <span>Item Already Recovered</span>
              </div>
            )}

            {relatedMatches.length > 0 && (
              <button
                type="button"
                onClick={() => navigate('ai-matches', { matchId: relatedMatches[0].id })}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                <GitCompareArrows className="h-4 w-4 text-violet-400" aria-hidden="true" />
                <span>View AI Match ({relatedMatches[0].overallConfidence}%)</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Related AI Matches */}
      {relatedMatches.length > 0 && (
        <section className="mt-10 rounded-2xl glass-surface p-6">
          <h2 className="font-display text-lg font-semibold text-white">
            AI Suggested Counterpart Reports
          </h2>
          <div className="mt-4 divide-y divide-slate-800">
            {relatedMatches.map((m) => {
              const other = item.type === 'lost' ? m.foundItem : m.lostItem;
              return (
                <div
                  key={m.id}
                  className="flex flex-col justify-between gap-4 py-4 first:pt-1 last:pb-1 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {other.name}{' '}
                      <span className="ml-2 font-mono text-xs text-blue-300 tabular-nums">
                        {m.overallConfidence}% simulated confidence
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      {other.location} · {other.date} · {other.id}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('ai-matches', { matchId: m.id })}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                  >
                    <span>Compare Reports</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
