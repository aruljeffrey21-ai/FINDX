export type ItemType = 'lost' | 'found';

export type ItemCategory =
  | 'Wallets & Bags'
  | 'Water Bottles & Gear'
  | 'ID Cards & Keys'
  | 'Electronics'
  | 'Books & Stationery'
  | 'Clothing'
  | 'Other';

export type CampusLocation =
  | 'Main Library'
  | 'Student Union'
  | 'Engineering Block'
  | 'Science Hall'
  | 'Cafeteria & Dining'
  | 'Sports Complex'
  | 'Lecture Hall B'
  | 'Campus Shuttle Stop';

export type ItemStatus = 'Active' | 'Matched' | 'Claimed' | 'Recovered';

export type ClaimStatus = 'Pending' | 'Approved' | 'Rejected';

export type PageRoute =
  | 'home'
  | 'dashboard'
  | 'report-lost'
  | 'report-found'
  | 'ai-matches'
  | 'browse'
  | 'item-details'
  | 'claims'
  | 'about';

export interface ReportItem {
  id: string;
  type: ItemType;
  name: string;
  category: ItemCategory;
  description: string;
  date: string; // YYYY-MM-DD
  location: CampusLocation;
  locationDetail?: string;
  imageUrl?: string;
  visualTags: string[];
  status: ItemStatus;
  /** Stored privately for staff/claim coordination; never rendered publicly */
  reporterContactPrivate: string;
  /** Stored privately; never rendered publicly */
  reporterNamePrivate: string;
  dropoffPoint?: string;
  createdAt: string;
}

export interface MatchSignals {
  imageSimilarity: number;
  nameSimilarity: number;
  descriptionSimilarity: number;
  categoryMatch: number;
  dateLocationRelevance: number;
}

export interface AIMatch {
  id: string;
  lostItem: ReportItem;
  foundItem: ReportItem;
  overallConfidence: number;
  signals: MatchSignals;
  matchedKeywords: string[];
  explanation: string;
}

export interface ClaimRequest {
  id: string;
  itemId: string;
  itemName: string;
  itemLocation: CampusLocation;
  matchedLostItemId?: string;
  claimantName: string;
  claimantStudentId: string;
  claimantEmail: string;
  proofDescription: string;
  status: ClaimStatus;
  submittedAt: string;
  reviewerNote?: string;
}

export interface ActivityEvent {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  kind: 'report' | 'match' | 'claim' | 'recovery';
}
