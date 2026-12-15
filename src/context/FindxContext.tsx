import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SEED_ACTIVITY, SEED_CLAIMS, SEED_ITEMS } from '../data/seedData';
import {
  ActivityEvent,
  AIMatch,
  CampusLocation,
  ClaimRequest,
  ClaimStatus,
  ItemCategory,
  PageRoute,
  ReportItem,
} from '../types';
import { extractVisualTags, generateAllMatches } from '../utils/aiMatcher';

const STORAGE_KEY = 'findx_state_v1';

const VALID_ROUTES = new Set<PageRoute>([
  'home',
  'dashboard',
  'report-lost',
  'report-found',
  'ai-matches',
  'browse',
  'item-details',
  'claims',
  'about',
]);

interface PersistedState {
  items: ReportItem[];
  claims: ClaimRequest[];
  activity: ActivityEvent[];
}

export interface NewReportInput {
  type: 'lost' | 'found';
  name: string;
  category: ItemCategory;
  description: string;
  date: string;
  location: CampusLocation;
  locationDetail?: string;
  imageUrl?: string;
  reporterContactPrivate: string;
  reporterNamePrivate: string;
  dropoffPoint?: string;
}

export interface NewClaimInput {
  itemId: string;
  matchedLostItemId?: string;
  claimantName: string;
  claimantStudentId: string;
  claimantEmail: string;
  proofDescription: string;
}

export type BrowseFilterType = 'all' | 'lost' | 'found';

interface NavigateOptions {
  itemId?: string;
  matchId?: string;
  claimItemId?: string;
  browseFilter?: BrowseFilterType;
}

interface FindxContextValue {
  route: PageRoute;
  selectedItemId: string | null;
  selectedMatchId: string | null;
  claimTargetItemId: string | null;
  browseFilter: BrowseFilterType;
  setBrowseFilter: (filter: BrowseFilterType) => void;
  navigate: (route: PageRoute, opts?: NavigateOptions) => void;
  items: ReportItem[];
  matches: AIMatch[];
  claims: ClaimRequest[];
  activity: ActivityEvent[];
  addReport: (input: NewReportInput) => { item: ReportItem; newMatches: AIMatch[] };
  submitClaim: (input: NewClaimInput) => ClaimRequest;
  updateClaimStatus: (claimId: string, status: ClaimStatus, note?: string) => void;
  resetDemoData: () => void;
}

const FindxContext = createContext<FindxContextValue | null>(null);

function parseHashLocation(): {
  route: PageRoute;
  itemId: string | null;
  matchId: string | null;
  claimItemId: string | null;
} {
  if (typeof window === 'undefined') {
    return { route: 'home', itemId: null, matchId: null, claimItemId: null };
  }
  const rawHash = window.location.hash.replace(/^#\/?/, '');
  if (!rawHash) {
    return { route: 'home', itemId: null, matchId: null, claimItemId: null };
  }
  const [segment, param] = rawHash.split('/');
  const route = VALID_ROUTES.has(segment as PageRoute) ? (segment as PageRoute) : 'home';
  const decodedParam = param ? decodeURIComponent(param) : null;

  return {
    route,
    itemId: route === 'item-details' ? decodedParam : null,
    matchId: route === 'ai-matches' ? decodedParam : null,
    claimItemId: route === 'claims' ? decodedParam : null,
  };
}

function buildHash(route: PageRoute, opts?: NavigateOptions): string {
  if (route === 'home') return '#/';
  if (route === 'item-details' && opts?.itemId) {
    return `#/item-details/${encodeURIComponent(opts.itemId)}`;
  }
  if (route === 'ai-matches' && opts?.matchId) {
    return `#/ai-matches/${encodeURIComponent(opts.matchId)}`;
  }
  if (route === 'claims' && opts?.claimItemId) {
    return `#/claims/${encodeURIComponent(opts.claimItemId)}`;
  }
  return `#/${route}`;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (Array.isArray(parsed.items) && Array.isArray(parsed.claims)) {
        return {
          items: parsed.items,
          claims: parsed.claims,
          activity: Array.isArray(parsed.activity) ? parsed.activity : SEED_ACTIVITY,
        };
      }
    }
  } catch {
    // Ignore storage read error
  }
  return {
    items: SEED_ITEMS,
    claims: SEED_CLAIMS,
    activity: SEED_ACTIVITY,
  };
}

export function FindxProvider({ children }: { children: React.ReactNode }) {
  const initialLoc = useMemo(() => parseHashLocation(), []);
  const [route, setRoute] = useState<PageRoute>(initialLoc.route);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(initialLoc.itemId);
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(initialLoc.matchId);
  const [claimTargetItemId, setClaimTargetItemId] = useState<string | null>(initialLoc.claimItemId);
  const [browseFilter, setBrowseFilter] = useState<BrowseFilterType>('all');

  const initial = useMemo(() => loadInitialState(), []);
  const [items, setItems] = useState<ReportItem[]>(initial.items);
  const [claims, setClaims] = useState<ClaimRequest[]>(initial.claims);
  const [activity, setActivity] = useState<ActivityEvent[]>(initial.activity);

  useEffect(() => {
    try {
      const state: PersistedState = { items, claims, activity };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Fallback: save without large data URLs if storage quota is tight
      try {
        const compactItems = items.map((it) =>
          it.imageUrl?.startsWith('data:') && it.imageUrl.length > 200000
            ? { ...it, imageUrl: undefined }
            : it
        );
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: compactItems, claims, activity }));
      } catch {
        // Ignore if storage completely unavailable
      }
    }
  }, [items, claims, activity]);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashLocation();
      setRoute(parsed.route);
      if (parsed.itemId !== null) setSelectedItemId(parsed.itemId);
      if (parsed.matchId !== null) setSelectedMatchId(parsed.matchId);
      if (parsed.claimItemId !== null) setClaimTargetItemId(parsed.claimItemId);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const matches = useMemo(() => generateAllMatches(items, 52), [items]);

  const navigate = useCallback((nextRoute: PageRoute, opts?: NavigateOptions) => {
    if (opts?.itemId !== undefined) setSelectedItemId(opts.itemId);
    if (opts?.matchId !== undefined) setSelectedMatchId(opts.matchId);
    if (opts?.claimItemId !== undefined) setClaimTargetItemId(opts.claimItemId);
    if (opts?.browseFilter !== undefined) setBrowseFilter(opts.browseFilter);

    const nextHash = buildHash(nextRoute, opts);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addReport = (input: NewReportInput) => {
    const prefix = input.type === 'lost' ? 'FX-L' : 'FX-F';
    const existingNums = items
      .map((i) => Number(i.id.split('-').pop()))
      .filter((n) => Number.isFinite(n));
    const maxNum = existingNums.length > 0 ? Math.max(...existingNums) : 2010;
    const id = `${prefix}-${maxNum + 1}`;

    const baseItem: ReportItem = {
      id,
      type: input.type,
      name: input.name.trim(),
      category: input.category,
      description: input.description.trim(),
      date: input.date,
      location: input.location,
      locationDetail: input.locationDetail?.trim() || undefined,
      imageUrl: input.imageUrl,
      visualTags: extractVisualTags(`${input.name} ${input.description}`),
      status: 'Active',
      reporterContactPrivate: input.reporterContactPrivate.trim(),
      reporterNamePrivate: input.reporterNamePrivate.trim() || 'Campus Member',
      dropoffPoint: input.dropoffPoint?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    const nextItems = [baseItem, ...items];
    const nextMatches = generateAllMatches(nextItems, 52);
    const relatedMatches = nextMatches.filter(
      (m) => m.lostItem.id === id || m.foundItem.id === id
    );

    const highConfidencePartnerIds = new Set(
      relatedMatches
        .filter((m) => m.overallConfidence >= 70)
        .flatMap((m) => [m.lostItem.id, m.foundItem.id])
    );

    const updatedItems = nextItems.map((it) => {
      if (highConfidencePartnerIds.has(it.id) && it.status === 'Active') {
        return { ...it, status: 'Matched' as const };
      }
      return it;
    });

    const savedItem = updatedItems.find((it) => it.id === id) || baseItem;
    setItems(updatedItems);

    const nowStamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const events: ActivityEvent[] = [
      {
        id: `ACT-${Date.now()}-R`,
        title: `New ${input.type} report submitted`,
        detail: `${savedItem.name} logged at ${savedItem.location}`,
        timestamp: nowStamp,
        kind: 'report',
      },
    ];

    if (relatedMatches.length > 0) {
      events.unshift({
        id: `ACT-${Date.now()}-M`,
        title: `AI match detected (${relatedMatches[0].overallConfidence}%)`,
        detail: `${relatedMatches[0].lostItem.name} ↔ ${relatedMatches[0].foundItem.name}`,
        timestamp: nowStamp,
        kind: 'match',
      });
    }

    setActivity((prev) => [...events, ...prev].slice(0, 14));

    return { item: savedItem, newMatches: relatedMatches };
  };

  const submitClaim = (input: NewClaimInput): ClaimRequest => {
    const targetItem = items.find((i) => i.id === input.itemId);
    const existingNums = claims
      .map((c) => Number(c.id.split('-').pop()))
      .filter((n) => Number.isFinite(n));
    const maxClaimNum = existingNums.length > 0 ? Math.max(...existingNums) : 403;

    const autoMatchedLostId =
      input.matchedLostItemId ||
      matches.find((m) => m.foundItem.id === input.itemId)?.lostItem.id;

    const claim: ClaimRequest = {
      id: `CLM-${maxClaimNum + 1}`,
      itemId: input.itemId,
      itemName: targetItem?.name || 'Reported Item',
      itemLocation: targetItem?.location || 'Main Library',
      matchedLostItemId: autoMatchedLostId,
      claimantName: input.claimantName.trim(),
      claimantStudentId: input.claimantStudentId.trim(),
      claimantEmail: input.claimantEmail.trim(),
      proofDescription: input.proofDescription.trim(),
      status: 'Pending',
      submittedAt: new Date().toISOString(),
    };

    setClaims((prev) => [claim, ...prev]);
    setItems((prev) =>
      prev.map((it) =>
        it.id === input.itemId && (it.status === 'Active' || it.status === 'Matched')
          ? { ...it, status: 'Claimed' }
          : it
      )
    );

    const nowStamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setActivity((prev) => [
      {
        id: `ACT-${Date.now()}-C`,
        title: `Claim submitted (${claim.id})`,
        detail: `Verification requested for ${claim.itemName}`,
        timestamp: nowStamp,
        kind: 'claim',
      },
      ...prev,
    ]);

    return claim;
  };

  const updateClaimStatus = (claimId: string, status: ClaimStatus, note?: string) => {
    const targetClaim = claims.find((c) => c.id === claimId);
    const nextClaims = claims.map((c) =>
      c.id === claimId
        ? {
            ...c,
            status,
            reviewerNote:
              note ||
              (status === 'Approved'
                ? 'Ownership proof verified. Ready for desk handover.'
                : status === 'Rejected'
                ? 'Insufficient matching details provided.'
                : undefined),
          }
        : c
    );
    setClaims(nextClaims);

    if (targetClaim && status === 'Approved') {
      setItems((prev) =>
        prev.map((it) =>
          it.id === targetClaim.itemId || it.id === targetClaim.matchedLostItemId
            ? { ...it, status: 'Recovered' }
            : it
        )
      );
    } else if (targetClaim && status === 'Rejected') {
      const hasOtherPending = nextClaims.some(
        (c) => c.itemId === targetClaim.itemId && c.status === 'Pending'
      );
      if (!hasOtherPending) {
        const hasMatch = matches.some(
          (m) =>
            (m.foundItem.id === targetClaim.itemId || m.lostItem.id === targetClaim.itemId) &&
            m.overallConfidence >= 70
        );
        setItems((prev) =>
          prev.map((it) =>
            it.id === targetClaim.itemId && it.status === 'Claimed'
              ? { ...it, status: hasMatch ? 'Matched' : 'Active' }
              : it
          )
        );
      }
    }

    if (targetClaim) {
      const nowStamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
      setActivity((prev) => [
        {
          id: `ACT-${Date.now()}-U`,
          title: `Claim ${status.toLowerCase()} (${claimId})`,
          detail: `${targetClaim.itemName} marked as ${status}`,
          timestamp: nowStamp,
          kind: status === 'Approved' ? 'recovery' : 'claim',
        },
        ...prev,
      ]);
    }
  };

  const resetDemoData = () => {
    setItems(SEED_ITEMS);
    setClaims(SEED_CLAIMS);
    setActivity(SEED_ACTIVITY);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <FindxContext.Provider
      value={{
        route,
        selectedItemId,
        selectedMatchId,
        claimTargetItemId,
        browseFilter,
        setBrowseFilter,
        navigate,
        items,
        matches,
        claims,
        activity,
        addReport,
        submitClaim,
        updateClaimStatus,
        resetDemoData,
      }}
    >
      {children}
    </FindxContext.Provider>
  );
}

export function useFindx() {
  const ctx = useContext(FindxContext);
  if (!ctx) {
    throw new Error('useFindx must be used inside FindxProvider');
  }
  return ctx;
}
