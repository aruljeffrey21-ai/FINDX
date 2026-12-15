import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  GitCompareArrows,
  ImagePlus,
  Lock,
  Trash2,
} from 'lucide-react';
import { useFindx } from '../context/FindxContext';
import { AIMatch, CampusLocation, ItemCategory, ReportItem } from '../types';
import { compressImageFile } from '../utils/imageUtils';

const CATEGORIES: ItemCategory[] = [
  'Wallets & Bags',
  'Water Bottles & Gear',
  'ID Cards & Keys',
  'Electronics',
  'Books & Stationery',
  'Clothing',
  'Other',
];

const LOCATIONS: CampusLocation[] = [
  'Main Library',
  'Student Union',
  'Engineering Block',
  'Science Hall',
  'Cafeteria & Dining',
  'Sports Complex',
  'Lecture Hall B',
  'Campus Shuttle Stop',
];

export function ReportFormPage({ mode }: { mode: 'lost' | 'found' }) {
  const { addReport, navigate } = useFindx();
  const isLost = mode === 'lost';

  const [name, setName] = useState('');
  const [category, setCategory] = useState<ItemCategory>('Wallets & Bags');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('2026-12-13');
  const [location, setLocation] = useState<CampusLocation>('Main Library');
  const [locationDetail, setLocationDetail] = useState('');
  const [dropoffPoint, setDropoffPoint] = useState('Main Library Security Desk');
  const [reporterName, setReporterName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [submittedResult, setSubmittedResult] = useState<{
    item: ReportItem;
    newMatches: AIMatch[];
  } | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid PNG, JPG, or WebP image file.');
      return;
    }
    setIsProcessingImage(true);
    setError(null);
    try {
      const optimized = await compressImageFile(file, 900, 0.82);
      setImageUrl(optimized);
    } catch {
      setError('Could not process the selected image. Please try another file.');
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !date || !contactInfo.trim()) {
      setError('Please complete all required fields before submitting.');
      return;
    }

    const result = addReport({
      type: mode,
      name,
      category,
      description,
      date,
      location,
      locationDetail,
      imageUrl,
      reporterContactPrivate: contactInfo,
      reporterNamePrivate: reporterName || 'Campus Member',
      dropoffPoint: isLost ? undefined : dropoffPoint,
    });

    setError(null);
    setSubmittedResult(result);
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setLocationDetail('');
    setContactInfo('');
    setReporterName('');
    setImageUrl(undefined);
    setSubmittedResult(null);
  };

  if (submittedResult) {
    const { item, newMatches } = submittedResult;
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl glass-surface p-8">
          <div className="flex items-center gap-3 text-emerald-300">
            <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
            <h1 className="font-display text-2xl font-bold text-white">
              {isLost ? 'Lost Item Report Submitted' : 'Found Item Report Submitted'}
            </h1>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Your report <span className="font-mono text-white">{item.id}</span> for{' '}
            <strong className="text-white">{item.name}</strong> has been saved and scanned by the
            FINDX AI matching engine. Your contact information remains private.
          </p>

          {newMatches.length > 0 ? (
            <div className="mt-6 rounded-xl border border-blue-500/30 bg-blue-950/30 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-blue-300">
                <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                <span>
                  {newMatches.length} Potential AI {newMatches.length === 1 ? 'Match' : 'Matches'}{' '}
                  Detected
                </span>
              </div>
              <div className="mt-3 space-y-3">
                {newMatches.slice(0, 3).map((m) => {
                  const counterpart = isLost ? m.foundItem : m.lostItem;
                  return (
                    <div
                      key={m.id}
                      className="flex flex-col justify-between gap-3 rounded-lg border border-slate-800 bg-slate-900/80 p-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{counterpart.name}</div>
                        <div className="text-xs text-slate-400">
                          {counterpart.location} · {counterpart.date} ·{' '}
                          <span className="font-mono text-blue-300 tabular-nums">
                            {m.overallConfidence}% simulated match
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('ai-matches', { matchId: m.id })}
                        className="inline-flex items-center gap-1.5 rounded-lg accent-gradient px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
                      >
                        <span>View Match</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-xs text-slate-400">
              No immediate high-confidence match was found yet. FINDX will keep your report active
              and compare it automatically against incoming reports.
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('item-details', { itemId: item.id })}
              className="rounded-xl accent-gradient px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              View Report Details
            </button>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              Go to Dashboard
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-slate-800 px-5 py-2.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-slate-800/80 pb-6">
        <p className="text-xs font-medium text-blue-400">
          {isLost ? 'Lost Belonging Intake' : 'Found Object Intake'}
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
          {isLost ? 'Report Lost Item' : 'Report Found Item'}
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          {isLost
            ? 'Provide accurate details so the FINDX AI engine can compare your report against found objects.'
            : 'Register an object found on campus or in a public space so its owner can verify and reclaim it.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-2xl glass-surface p-6 sm:p-8">
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-200"
          >
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="item-name" className="block text-xs font-semibold text-slate-200">
              {isLost ? 'Item Name *' : 'Found Item Name *'}
            </label>
            <input
              id="item-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                isLost
                  ? 'e.g., Black leather wallet, Blue water bottle, Student ID card'
                  : 'e.g., Found black leather wallet, Silver earbuds case'
              }
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="item-category" className="block text-xs font-semibold text-slate-200">
              {isLost ? 'Item Category *' : 'Category *'}
            </label>
            <select
              id="item-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ItemCategory)}
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="item-date" className="block text-xs font-semibold text-slate-200">
              {isLost ? 'Lost Date *' : 'Found Date *'}
            </label>
            <input
              id="item-date"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 font-mono text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="item-location" className="block text-xs font-semibold text-slate-200">
              {isLost ? 'Lost Location *' : 'Found Location *'}
            </label>
            <select
              id="item-location"
              value={location}
              onChange={(e) => setLocation(e.target.value as CampusLocation)}
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="location-detail" className="block text-xs font-semibold text-slate-200">
              Specific Area / Room (Optional)
            </label>
            <input
              id="location-detail"
              type="text"
              value={locationDetail}
              onChange={(e) => setLocationDetail(e.target.value)}
              placeholder="e.g., 2nd Floor Study Table 8"
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="item-description" className="block text-xs font-semibold text-slate-200">
            Description *
          </label>
          <textarea
            id="item-description"
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe color, brand, material, markings, stickers, or identifying features..."
            className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Upload Image */}
        <div>
          <span className="block text-xs font-semibold text-slate-200">
            {isLost ? 'Upload Item Image (Optional Reference)' : 'Upload Image (Recommended)'}
          </span>
          <div className="mt-2 flex flex-col gap-4 rounded-xl border border-dashed border-slate-700 bg-slate-950/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                <ImagePlus className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-200">
                  Attach a photo for visual AI comparison
                </p>
                <p className="text-xs text-slate-400">PNG, JPG, or WebP stored locally in browser</p>
              </div>
            </div>

            <label className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap">
              <span>{isProcessingImage ? 'Optimizing...' : 'Choose File'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          </div>

          {imageUrl && (
            <div className="mt-3 flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <img
                src={imageUrl}
                alt="Uploaded item preview"
                className="h-16 w-20 rounded-lg object-cover"
              />
              <div className="flex-1 text-xs text-slate-300">Image attached for AI matching</div>
              <button
                type="button"
                onClick={() => setImageUrl(undefined)}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-950/50 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          )}
        </div>

        {/* Private Contact & Dropoff */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Private Verification Information (Never Shown Publicly)</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reporter-name" className="block text-xs font-medium text-slate-300">
                Your Name (Optional)
              </label>
              <input
                id="reporter-name"
                type="text"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                placeholder="e.g., Alex Rivera"
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-info" className="block text-xs font-medium text-slate-300">
                Contact Information (Email or Phone) *
              </label>
              <input
                id="contact-info"
                type="text"
                required
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="e.g., alex.r@campus.edu"
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {!isLost && (
              <div className="sm:col-span-2">
                <label htmlFor="dropoff-point" className="block text-xs font-medium text-slate-300">
                  Item Drop-off / Holding Desk
                </label>
                <input
                  id="dropoff-point"
                  type="text"
                  value={dropoffPoint}
                  onChange={(e) => setDropoffPoint(e.target.value)}
                  placeholder="e.g., Main Library Security Desk"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isProcessingImage}
            className="rounded-xl accent-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLost ? 'Submit Lost Report' : 'Submit Found Report'}
          </button>
        </div>
      </form>
    </div>
  );
}
