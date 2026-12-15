import { AIMatch, CampusLocation, MatchSignals, ReportItem } from '../types';

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'of', 'in', 'on', 'at', 'near', 'by', 'with',
  'for', 'to', 'from', 'it', 'is', 'was', 'my', 'lost', 'found', 'item', 'inside',
  'around', 'outside', 'has', 'have', 'that', 'this', 'very', 'some', 'small',
]);

const SYNONYMS: Record<string, string> = {
  wallets: 'wallet',
  billfold: 'wallet',
  bottles: 'bottle',
  flask: 'bottle',
  hydroflask: 'bottle',
  thermos: 'bottle',
  tumbler: 'bottle',
  cards: 'card',
  earphones: 'earbuds',
  airpods: 'earbuds',
  headphones: 'earbuds',
  keys: 'key',
  keychain: 'key',
  bags: 'bag',
  backpack: 'bag',
  rucksack: 'bag',
  satchel: 'bag',
  laptops: 'laptop',
  macbook: 'laptop',
  notebook: 'notebook',
  books: 'book',
  textbook: 'book',
  calculators: 'calculator',
  phones: 'phone',
  smartphone: 'phone',
  iphone: 'phone',
  android: 'phone',
  glasses: 'eyewear',
  sunglasses: 'eyewear',
  spectacles: 'eyewear',
  grey: 'gray',
  colour: 'color',
};

const LOCATION_ZONES: Record<CampusLocation, { zone: string; x: number; y: number }> = {
  'Main Library': { zone: 'Central Quad', x: 0, y: 0 },
  'Student Union': { zone: 'Central Quad', x: 1, y: 0.4 },
  'Cafeteria & Dining': { zone: 'Central Quad', x: 0.6, y: -0.5 },
  'Engineering Block': { zone: 'North Campus', x: -1.5, y: 2.0 },
  'Science Hall': { zone: 'North Campus', x: -0.8, y: 1.8 },
  'Sports Complex': { zone: 'East Campus', x: 2.8, y: -0.4 },
  'Lecture Hall B': { zone: 'South Campus', x: -0.4, y: -2.0 },
  'Campus Shuttle Stop': { zone: 'South Campus', x: 0.5, y: -2.4 },
};

const VISUAL_KEYWORDS = new Set([
  'black', 'blue', 'navy', 'white', 'gray', 'silver', 'red', 'green', 'yellow',
  'orange', 'purple', 'pink', 'brown', 'tan', 'beige', 'gold', 'maroon',
  'leather', 'matte', 'stainless', 'steel', 'plastic', 'metal', 'fabric', 'felt',
  'nylon', 'denim', 'canvas', 'card', 'wallet', 'bottle', 'earbuds', 'case',
  'sleeve', 'laptop', 'zipper', 'lanyard', 'id', 'chip', 'bifold', 'insulated',
  'cap', 'key', 'calculator', 'bag', 'phone', 'charger', 'umbrella', 'eyewear',
  'watch', 'jacket', 'hoodie', 'book', 'notebook', 'pen',
]);

function normalizeToken(token: string): string {
  if (SYNONYMS[token]) return SYNONYMS[token];
  if (token.length > 4 && token.endsWith('s') && !token.endsWith('ss')) {
    const singular = token.slice(0, -1);
    return SYNONYMS[singular] || singular;
  }
  return token;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w))
    .map(normalizeToken);
}

export function extractVisualTags(text: string): string[] {
  const tokens = tokenize(text);
  const matched = tokens.filter((t) => VISUAL_KEYWORDS.has(t));
  if (matched.length > 0) {
    return Array.from(new Set(matched));
  }
  return Array.from(new Set(tokens)).slice(0, 6);
}

function jaccardSimilarity(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const setA = new Set(a);
  const setB = new Set(b);
  let intersection = 0;
  for (const item of setA) {
    if (setB.has(item)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function tokenOverlapWithPartial(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  let scoreSum = 0;
  for (const tokA of a) {
    let best = 0;
    for (const tokB of b) {
      if (tokA === tokB) {
        best = 1;
        break;
      }
      if (tokA.length >= 4 && tokB.length >= 4 && (tokA.includes(tokB) || tokB.includes(tokA))) {
        best = Math.max(best, 0.78);
      }
    }
    scoreSum += best;
  }
  const forward = scoreSum / a.length;
  let reverseSum = 0;
  for (const tokB of b) {
    let best = 0;
    for (const tokA of a) {
      if (tokB === tokA) {
        best = 1;
        break;
      }
      if (tokA.length >= 4 && tokB.length >= 4 && (tokA.includes(tokB) || tokB.includes(tokA))) {
        best = Math.max(best, 0.78);
      }
    }
    reverseSum += best;
  }
  const reverse = reverseSum / b.length;
  return (forward + reverse) / 2;
}

function computeDateLocationScore(lost: ReportItem, found: ReportItem): number {
  const lostTime = new Date(lost.date).getTime();
  const foundTime = new Date(found.date).getTime();
  const diffDays = Number.isFinite(foundTime - lostTime)
    ? (foundTime - lostTime) / (1000 * 60 * 60 * 24)
    : 0;

  let dateScore = 0.5;
  if (diffDays < -2) {
    dateScore = 0.15;
  } else if (diffDays >= -1 && diffDays <= 1) {
    dateScore = 1.0;
  } else if (diffDays > 1 && diffDays <= 5) {
    dateScore = 0.85;
  } else if (diffDays > 5 && diffDays <= 14) {
    dateScore = 0.62;
  } else {
    dateScore = 0.35;
  }

  const locA = LOCATION_ZONES[lost.location];
  const locB = LOCATION_ZONES[found.location];
  let locationScore = 0.4;
  if (lost.location === found.location) {
    locationScore = 1.0;
  } else if (locA && locB) {
    const dist = Math.hypot(locA.x - locB.x, locA.y - locB.y);
    if (locA.zone === locB.zone) {
      locationScore = 0.86;
    } else if (dist < 2.5) {
      locationScore = 0.65;
    } else {
      locationScore = 0.35;
    }
  }

  return Math.round((dateScore * 0.45 + locationScore * 0.55) * 100);
}

function computeSimulatedImageSimilarity(lost: ReportItem, found: ReportItem): number {
  const tagsA =
    lost.visualTags.length > 0
      ? lost.visualTags.map(normalizeToken)
      : extractVisualTags(`${lost.name} ${lost.description}`);
  const tagsB =
    found.visualTags.length > 0
      ? found.visualTags.map(normalizeToken)
      : extractVisualTags(`${found.name} ${found.description}`);

  const tagScore = jaccardSimilarity(tagsA, tagsB);
  const hasBothImages = Boolean(lost.imageUrl && found.imageUrl);
  const categoryBonus = lost.category === found.category ? 0.28 : 0.05;
  const imagePresenceBoost = hasBothImages ? 0.18 : 0.08;

  const raw = Math.min(0.98, tagScore * 0.68 + categoryBonus + imagePresenceBoost);
  return Math.round(raw * 100);
}

export function compareReports(lost: ReportItem, found: ReportItem): AIMatch {
  const nameTokensA = tokenize(lost.name);
  const nameTokensB = tokenize(found.name);
  const nameSimRaw = tokenOverlapWithPartial(nameTokensA, nameTokensB);
  const nameSimilarity = Math.round(nameSimRaw * 100);

  const descTokensA = tokenize(`${lost.name} ${lost.description}`);
  const descTokensB = tokenize(`${found.name} ${found.description}`);
  const descOverlap = tokenOverlapWithPartial(descTokensA, descTokensB);
  const descriptionSimilarity = Math.round(Math.min(1, descOverlap * 1.15) * 100);

  const categoryMatch = lost.category === found.category ? 100 : 20;
  const dateLocationRelevance = computeDateLocationScore(lost, found);
  const imageSimilarity = computeSimulatedImageSimilarity(lost, found);

  const signals: MatchSignals = {
    imageSimilarity,
    nameSimilarity,
    descriptionSimilarity,
    categoryMatch,
    dateLocationRelevance,
  };

  const weighted =
    signals.imageSimilarity * 0.24 +
    signals.nameSimilarity * 0.28 +
    signals.descriptionSimilarity * 0.22 +
    signals.categoryMatch * 0.14 +
    signals.dateLocationRelevance * 0.12;

  const overallConfidence = Math.max(5, Math.min(98, Math.round(weighted)));

  const matchedKeywords = Array.from(
    new Set(descTokensA.filter((t) => descTokensB.includes(t)))
  ).slice(0, 6);

  const locationRelation =
    lost.location === found.location
      ? `Both reported at ${lost.location}`
      : LOCATION_ZONES[lost.location]?.zone === LOCATION_ZONES[found.location]?.zone
      ? `Nearby buildings in ${LOCATION_ZONES[lost.location].zone}`
      : `${lost.location} to ${found.location}`;

  const explanation =
    overallConfidence >= 75
      ? `Strong multi-signal alignment across ${lost.category.toLowerCase()} attributes (${matchedKeywords.join(', ') || 'visual match'}) and ${locationRelation.toLowerCase()}.`
      : overallConfidence >= 50
      ? `Moderate semantic overlap in ${lost.category.toLowerCase()} keywords; manual verification of ownership details recommended.`
      : `Low cross-report alignment; category or spatial-temporal signals diverge significantly.`;

  return {
    id: `M-${lost.id}-${found.id}`,
    lostItem: lost,
    foundItem: found,
    overallConfidence,
    signals,
    matchedKeywords,
    explanation,
  };
}

export function generateAllMatches(items: ReportItem[], minConfidence = 52): AIMatch[] {
  const lostItems = items.filter((i) => i.type === 'lost' && i.status !== 'Recovered');
  const foundItems = items.filter((i) => i.type === 'found' && i.status !== 'Recovered');

  const matches: AIMatch[] = [];
  for (const lost of lostItems) {
    for (const found of foundItems) {
      const match = compareReports(lost, found);
      if (match.overallConfidence >= minConfidence) {
        matches.push(match);
      }
    }
  }

  return matches.sort((a, b) => b.overallConfidence - a.overallConfidence);
}
