import React, { useMemo, useState } from 'react';
import { Filter, RotateCcw, Search } from 'lucide-react';
import { ItemMedia } from '../components/ItemMedia';
import { ItemStatusLabel, ItemTypeLabel } from '../components/StatusIndicator';
import { useFindx } from '../context/FindxContext';
import { CampusLocation, ItemCategory } from '../types';

const CATEGORIES: ('All' | ItemCategory)[] = [
  'All',
  'Wallets & Bags',
  'Water Bottles & Gear',
  'ID Cards & Keys',
  'Electronics',
  'Books & Stationery',
  'Clothing',
  'Other',
];

const LOCATIONS: ('All' | CampusLocation)[] = [
  'All',
  'Main Library',
  'Student Union',
  'Engineering Block',
  'Science Hall',
  'Cafeteria & Dining',
  'Sports Complex',
  'Lecture Hall B',
  'Campus Shuttle Stop',
];

export function BrowsePage() {
  const { items, browseFilter, setBrowseFilter, navigate } = useFindx();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ItemCategory>('All');
  const [locationFilter, setLocationFilter] = useState<'All' | CampusLocation>('All');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (browseFilter !== 'all' && item.type !== browseFilter) return false;
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (locationFilter !== 'All' && item.location !== locationFilter) return false;
      if (q) {
        const haystack = `${item.name} ${item.description} ${item.category} ${item.location} ${item.locationDetail || ''} ${item.status} ${item.id}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [items, query, browseFilter, categoryFilter, locationFilter]);

  const resetFilters = () => {
    setQuery('');
    setBrowseFilter('all');
    setCategoryFilter('All');
    setLocationFilter('All');
  };

  const hasActiveFilters =
    query.trim() !== '' ||
    browseFilter !== 'all' ||
    categoryFilter !== 'All' ||
    locationFilter !== 'All';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-blue-400">Campus Inventory</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
            Search &amp; Filter Reports
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Browse all lost and found belongings by name, category, location, or report type.
          </p>
        </div>

        {/* Segmented Lost / Found Status Selector */}
        <div className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1 self-start">
          {(['all', 'lost', 'found'] as const).map((tab) => {
            const label = tab === 'all' ? 'All Reports' : tab === 'lost' ? 'Lost Only' : 'Found Only';
            const active = browseFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setBrowseFilter(tab)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'accent-gradient text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl glass-surface p-5 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by item name or keywords (e.g. wallet, bottle, ID)..."
            aria-label="Search items by name or keywords"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="md:col-span-3">
          <label className="sr-only" htmlFor="filter-category">
            Filter by category
          </label>
          <select
            id="filter-category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'All' | ItemCategory)}
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label className="sr-only" htmlFor="filter-location">
            Filter by location
          </label>
          <select
            id="filter-location"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value as 'All' | CampusLocation)}
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc === 'All' ? 'All Locations' : loc}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center md:col-span-1">
          <button
            type="button"
            onClick={resetFilters}
            disabled={!hasActiveFilters}
            title="Reset all filters"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900 px-3 py-2.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="md:hidden">Reset</span>
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
          <span>
            Showing <strong className="text-white tabular-nums">{filteredItems.length}</strong> of{' '}
            <span className="tabular-nums">{items.length}</span> reports
          </span>
        </div>
        <span>Private contact info hidden for safety</span>
      </div>

      {/* Results Grid or Empty State */}
      {filteredItems.length === 0 ? (
        <div className="mt-8 rounded-2xl glass-surface p-12 text-center">
          <p className="font-display text-lg font-semibold text-white">No matching items found</p>
          <p className="mt-1.5 text-sm text-slate-400">
            Try clearing your search filters or submit a new report so AI can watch for future matches.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              Clear Filters
            </button>
            <button
              type="button"
              onClick={() => navigate('report-lost')}
              className="rounded-xl accent-gradient px-4 py-2.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
            >
              Report Lost Item
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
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

                <h2 className="mt-2.5 font-display text-lg font-semibold text-white group-hover:text-blue-300 transition-colors line-clamp-1">
                  {item.name}
                </h2>

                <p className="mt-1.5 text-sm leading-relaxed text-slate-400 line-clamp-2">
                  {item.description}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-800/80 text-xs text-slate-400">
                  <span className="truncate">
                    {item.category} · {item.location}
                  </span>
                  <span className="font-mono tabular-nums shrink-0">{item.date}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
