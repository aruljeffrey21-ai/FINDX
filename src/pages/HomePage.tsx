import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, PlusCircle, SearchCheck, ShieldCheck } from 'lucide-react';
import { ItemMedia } from '../components/ItemMedia';
import { ItemStatusLabel, ItemTypeLabel } from '../components/StatusIndicator';
import { useFindx } from '../context/FindxContext';

export function HomePage() {
  const { items, matches, navigate } = useFindx();

  const foundItems = items.filter((item) => item.type === 'found').slice(0, 4);
  const totalReported = 1272 + items.length;
  const totalMatches = 839 + matches.length;
  const totalRecovered = 716 + items.filter((i) => i.status === 'Recovered').length;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-[#060B18]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl"
        />

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="mb-4 text-sm font-medium tracking-wide text-blue-400">
                FINDX Campus &amp; Public Recovery Platform
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)', lineHeight: 1.08 }}
              >
                Lost Something? Let AI Help You Find It.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                An intelligent Lost and Found platform that connects lost belongings with their
                rightful owners through AI-powered matching.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate('report-lost')}
                  className="inline-flex items-center gap-2 rounded-xl accent-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-transform duration-150 hover:opacity-95 active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  <PlusCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Report Lost Item</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('report-found')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap cursor-pointer"
                >
                  <SearchCheck className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>Report Found Item</span>
                </button>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>Private contact protection</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>Multi-signal image &amp; text matching</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => navigate('ai-matches')}
                  className="inline-flex items-center gap-1 font-medium text-blue-300 hover:text-blue-200 underline underline-offset-4 cursor-pointer"
                >
                  <span>Inspect live AI matches</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            {/* Right Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6 flex"
            >
              <div className="w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">
                <img
                  src="/src/assets/images/hero_findx_illustration_1797171336654.jpg"
                  alt="FINDX isometric illustration showing a black wallet, blue water bottle, wireless earbuds, and student ID linked by AI matching lines"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover min-h-[280px] lg:min-h-[380px]"
                />
              </div>
            </motion.div>
          </div>

          {/* 4-Column Statistics Strip below Hero Split */}
          <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl glass-surface p-6 sm:grid-cols-4 sm:gap-6">
            <div className="border-slate-800/80 sm:border-r sm:pr-6">
              <div className="text-xs font-medium text-slate-400">Reported Items</div>
              <div className="mt-1.5 font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                {totalReported.toLocaleString()}
              </div>
              <div className="mt-1 text-xs text-slate-400">Across 8 campus zones</div>
            </div>

            <div className="border-slate-800/80 sm:border-r sm:pr-6">
              <div className="text-xs font-medium text-slate-400">AI Matches Identified</div>
              <div className="mt-1.5 font-display text-2xl font-bold text-blue-400 tabular-nums sm:text-3xl">
                {totalMatches.toLocaleString()}
              </div>
              <div className="mt-1 text-xs text-slate-400">Cross-modal verification</div>
            </div>

            <div className="border-slate-800/80 sm:border-r sm:pr-6">
              <div className="text-xs font-medium text-slate-400">Belongings Recovered</div>
              <div className="mt-1.5 font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                {totalRecovered.toLocaleString()}
              </div>
              <div className="mt-1 text-xs text-slate-400">Verified owner handovers</div>
            </div>

            <div>
              <div className="text-xs font-medium text-slate-400">Average Match Window</div>
              <div className="mt-1.5 font-display text-2xl font-bold text-violet-300 tabular-nums sm:text-3xl">
                3.4 hrs
              </div>
              <div className="mt-1 text-xs text-slate-400">From report to alert</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section (Clean White Editorial Contrast Band) */}
      <section className="border-b border-slate-200 bg-white text-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">How FINDX Works</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              From misplaced item to verified return in three structured steps
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-200 pt-10 md:grid-cols-3">
            <div className="space-y-3">
              <div className="font-mono text-sm font-semibold text-blue-700 tabular-nums">01.</div>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Submit a Lost or Found Report
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Enter the item name, category, location, date, and optional photo. Reporter contact
                information stays encrypted and hidden from public listings.
              </p>
            </div>

            <div className="space-y-3">
              <div className="font-mono text-sm font-semibold text-violet-700 tabular-nums">02.</div>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                AI Multi-Signal Comparison
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Our matching engine scores visual features, title tokens, description keywords,
                category alignment, and campus building proximity to surface high-confidence pairs.
              </p>
            </div>

            <div className="space-y-3">
              <div className="font-mono text-sm font-semibold text-blue-700 tabular-nums">03.</div>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Claim Verification &amp; Pickup
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Owners submit private proof of ownership—such as card contents or unique wear
                marks—before collecting the item from a verified campus desk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recently Found Items */}
      <section className="bg-[#060B18] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-blue-400">Campus Registry</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured Recently Found Items
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('browse')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100 hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Browse All Items</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {foundItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate('item-details', { itemId: item.id })}
                className="group flex flex-col overflow-hidden rounded-2xl glass-surface text-left transition-transform duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <ItemMedia
                  imageUrl={item.imageUrl}
                  name={item.name}
                  category={item.category}
                  className="aspect-[4/3] w-full"
                />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <ItemTypeLabel type={item.type} />
                    <ItemStatusLabel status={item.status} />
                  </div>

                  <h3 className="mt-2.5 font-display text-base font-semibold text-white group-hover:text-blue-300 transition-colors line-clamp-1">
                    {item.name}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-4 flex items-center gap-2 text-xs text-slate-400 truncate">
                    <span>{item.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.date}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Bottom Conversion Strip */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-blue-500/25 bg-gradient-to-r from-blue-950/60 via-slate-900/90 to-violet-950/60 p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Ready to check if your item has already been turned in?
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Explore the live AI Smart Matching workspace or track active reports on your dashboard.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('ai-matches')}
                className="inline-flex items-center gap-2 rounded-xl accent-gradient px-5 py-3 text-sm font-semibold text-white hover:opacity-95 whitespace-nowrap cursor-pointer"
              >
                <span>Open AI Matcher</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                <span>View Dashboard</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
