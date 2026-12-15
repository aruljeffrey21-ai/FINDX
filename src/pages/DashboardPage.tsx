import React from 'react';
import {
  ArrowRight,
  Clock,
  GitCompareArrows,
  PlusCircle,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import { ItemMedia } from '../components/ItemMedia';
import {
  ClaimStatusLabel,
  ItemStatusLabel,
  ItemTypeLabel,
} from '../components/StatusIndicator';
import { useFindx } from '../context/FindxContext';

export function DashboardPage() {
  const { items, matches, claims, activity, navigate } = useFindx();

  const totalLost = items.filter((i) => i.type === 'lost').length;
  const totalFound = items.filter((i) => i.type === 'found').length;
  const successfulMatches = matches.filter((m) => m.overallConfidence >= 70).length;
  const pendingClaims = claims.filter((c) => c.status === 'Pending').length;

  const recentReports = [...items]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  const topMatches = matches.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-blue-400">Operations Overview</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
            User Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Monitor campus reports, simulated AI match pairs, and pending ownership claims.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => navigate('report-lost')}
            className="inline-flex items-center gap-2 rounded-lg accent-gradient px-4 py-2 text-xs font-semibold text-white hover:opacity-95 whitespace-nowrap cursor-pointer"
          >
            <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Report Lost</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('report-found')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap cursor-pointer"
          >
            <SearchCheck className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>Report Found</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => navigate('browse', { browseFilter: 'lost' })}
          className="rounded-2xl glass-surface p-5 text-left transition-colors hover:border-blue-500/40 cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-400">Total Lost Items</div>
          <div className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
            {totalLost}
          </div>
          <div className="mt-2 text-xs text-slate-400">Active student &amp; staff reports</div>
        </button>

        <button
          type="button"
          onClick={() => navigate('browse', { browseFilter: 'found' })}
          className="rounded-2xl glass-surface p-5 text-left transition-colors hover:border-blue-500/40 cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-400">Total Found Items</div>
          <div className="mt-2 font-display text-3xl font-bold text-blue-400 tabular-nums">
            {totalFound}
          </div>
          <div className="mt-2 text-xs text-slate-400">Logged at campus security desks</div>
        </button>

        <button
          type="button"
          onClick={() => navigate('ai-matches')}
          className="rounded-2xl glass-surface p-5 text-left transition-colors hover:border-violet-500/40 cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-400">Successful Matches</div>
          <div className="mt-2 font-display text-3xl font-bold text-violet-300 tabular-nums">
            {successfulMatches}
          </div>
          <div className="mt-2 text-xs text-slate-400">High-confidence AI pairs (&ge;70%)</div>
        </button>

        <button
          type="button"
          onClick={() => navigate('claims')}
          className="rounded-2xl glass-surface p-5 text-left transition-colors hover:border-amber-500/40 cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-400">Pending Claims</div>
          <div className="mt-2 font-display text-3xl font-bold text-amber-300 tabular-nums">
            {pendingClaims}
          </div>
          <div className="mt-2 text-xs text-slate-400">Awaiting ownership verification</div>
        </button>
      </div>

      {/* Main Content Split */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left 8 Columns: AI Suggested Matches + Recent Reports */}
        <div className="space-y-8 lg:col-span-8">
          {/* AI Suggested Matches */}
          <section className="rounded-2xl glass-surface p-6">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  AI Suggested Matches
                </h2>
                <p className="text-xs text-slate-400">
                  Simulated multi-signal pairings ready for owner review
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('ai-matches')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap cursor-pointer"
              >
                <span>View All ({matches.length})</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 divide-y divide-slate-800/80">
              {topMatches.map((match) => (
                <div
                  key={match.id}
                  className="flex flex-col justify-between gap-4 py-4 first:pt-1 last:pb-1 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-800">
                      <ItemMedia
                        imageUrl={match.foundItem.imageUrl || match.lostItem.imageUrl}
                        name={match.foundItem.name}
                        category={match.foundItem.category}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
                        <span className="truncate">{match.lostItem.name}</span>
                        <GitCompareArrows
                          className="h-3.5 w-3.5 text-violet-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{match.foundItem.name}</span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span>{match.foundItem.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{match.lostItem.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-blue-300 tabular-nums">
                          {match.overallConfidence}% simulated confidence
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('ai-matches', { matchId: match.id })}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View Match</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Reports Table */}
          <section className="rounded-2xl glass-surface p-6">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">Recent Reports</h2>
                <p className="text-xs text-slate-400">
                  Latest lost and found items registered across campus
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('browse', { browseFilter: 'all' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap cursor-pointer"
              >
                <span>Search &amp; Filter</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-medium text-slate-400">
                    <th className="py-2.5 pr-4">Item</th>
                    <th className="py-2.5 px-3">Type</th>
                    <th className="py-2.5 px-3">Location</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 pl-3 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {recentReports.map((item) => (
                    <tr
                      key={item.id}
                      tabIndex={0}
                      onClick={() => navigate('item-details', { itemId: item.id })}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          navigate('item-details', { itemId: item.id });
                        }
                      }}
                      className="cursor-pointer transition-colors hover:bg-slate-800/40 focus-visible:outline-none focus-visible:bg-slate-800/60"
                    >
                      <td className="py-3 pr-4">
                        <div className="font-medium text-white">{item.name}</div>
                        <div className="text-xs text-slate-400">
                          {item.category} · <span className="font-mono">{item.id}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <ItemTypeLabel type={item.type} />
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-300 whitespace-nowrap">
                        {item.location}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <ItemStatusLabel status={item.status} />
                      </td>
                      <td className="py-3 pl-3 text-right font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
                        {item.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right 4 Columns: Recent Activity + Claims Queue */}
        <div className="space-y-8 lg:col-span-4">
          {/* Recent Activity */}
          <section className="rounded-2xl glass-surface p-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="font-display text-lg font-semibold text-white">Recent Activity</h2>
              <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </div>

            <div className="mt-4 space-y-4">
              {activity.slice(0, 6).map((ev) => (
                <div key={ev.id} className="border-b border-slate-800/60 pb-3.5 last:border-b-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">{ev.title}</span>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                      {ev.timestamp}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{ev.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Claims Snapshot */}
          <section className="rounded-2xl glass-surface p-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="font-display text-lg font-semibold text-white">Claim Queue</h2>
              <ShieldCheck className="h-4 w-4 text-blue-400" aria-hidden="true" />
            </div>

            <div className="mt-4 space-y-3.5">
              {claims.slice(0, 4).map((claim) => (
                <div
                  key={claim.id}
                  className="flex items-start justify-between gap-3 border-b border-slate-800/60 pb-3 last:border-b-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-white">{claim.itemName}</div>
                    <div className="mt-0.5 text-xs text-slate-400">
                      <span className="font-mono">{claim.id}</span> · {claim.itemLocation}
                    </div>
                  </div>
                  <div className="shrink-0">
                    <ClaimStatusLabel status={claim.status} />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate('claims')}
              className="mt-5 w-full rounded-xl border border-slate-700 bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Manage Claims &amp; Verification
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
