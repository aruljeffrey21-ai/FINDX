import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, ShieldCheck, XCircle } from 'lucide-react';
import { ClaimStatusLabel } from '../components/StatusIndicator';
import { useFindx } from '../context/FindxContext';

function maskEmail(email: string): string {
  const [user, domain] = email.split('@');
  if (!user || !domain) return '***@campus.edu';
  const visible = user.slice(0, 2);
  return `${visible}***@${domain}`;
}

export function ClaimsPage() {
  const { items, claims, claimTargetItemId, submitClaim, updateClaimStatus } = useFindx();

  const claimableItems = items.filter((i) => i.status !== 'Recovered');
  const [selectedItemId, setSelectedItemId] = useState(
    claimTargetItemId || claimableItems[0]?.id || ''
  );
  const [claimantName, setClaimantName] = useState('');
  const [claimantStudentId, setClaimantStudentId] = useState('');
  const [claimantEmail, setClaimantEmail] = useState('');
  const [proofDescription, setProofDescription] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (claimTargetItemId) {
      setSelectedItemId(claimTargetItemId);
    }
  }, [claimTargetItemId]);

  useEffect(() => {
    if (claimableItems.length > 0 && !claimableItems.some((i) => i.id === selectedItemId)) {
      setSelectedItemId(claimableItems[0].id);
    }
  }, [claimableItems, selectedItemId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !selectedItemId ||
      !claimantName.trim() ||
      !claimantStudentId.trim() ||
      !claimantEmail.trim() ||
      proofDescription.trim().length < 12
    ) {
      setFormError(
        'Please fill in all fields and provide a detailed proof of ownership (at least 12 characters).'
      );
      return;
    }

    const created = submitClaim({
      itemId: selectedItemId,
      claimantName,
      claimantStudentId,
      claimantEmail,
      proofDescription,
    });

    setFormError(null);
    setSubmittedNotice(
      `Claim ${created.id} submitted with status Pending. Your email and ID remain hidden from public views.`
    );
    setClaimantName('');
    setClaimantStudentId('');
    setClaimantEmail('');
    setProofDescription('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-slate-800/80 pb-6">
        <p className="text-xs font-medium text-blue-400">Ownership Verification</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
          Claim &amp; Recovery System
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          Submit proof of ownership to reclaim matched or found belongings without exposing personal
          contact details publicly.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Claim Form */}
        <section className="rounded-2xl glass-surface p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
            <ShieldCheck className="h-4.5 w-4.5 text-blue-400" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-white">
              Submit Claim Request
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {formError && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-xs text-rose-200"
              >
                {formError}
              </div>
            )}

            {submittedNotice && (
              <div
                role="status"
                className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-xs text-emerald-200"
              >
                {submittedNotice}
              </div>
            )}

            <div>
              <label htmlFor="claim-item" className="block text-xs font-semibold text-slate-200">
                Select Item to Claim *
              </label>
              <select
                id="claim-item"
                value={selectedItemId}
                onChange={(e) => setSelectedItemId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
              >
                {claimableItems.map((it) => (
                  <option key={it.id} value={it.id}>
                    {it.name} ({it.type === 'found' ? 'Found' : 'Lost'} · {it.location} · {it.id})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="claimant-name" className="block text-xs font-semibold text-slate-200">
                Full Name *
              </label>
              <input
                id="claimant-name"
                type="text"
                required
                value={claimantName}
                onChange={(e) => setClaimantName(e.target.value)}
                placeholder="e.g., Rohan Mehta"
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="claimant-id" className="block text-xs font-semibold text-slate-200">
                  Student / Staff ID *
                </label>
                <input
                  id="claimant-id"
                  type="text"
                  required
                  value={claimantStudentId}
                  onChange={(e) => setClaimantStudentId(e.target.value)}
                  placeholder="e.g., STU-2026-4410"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="claimant-email"
                  className="block text-xs font-semibold text-slate-200"
                >
                  Campus Email (Private) *
                </label>
                <input
                  id="claimant-email"
                  type="email"
                  required
                  value={claimantEmail}
                  onChange={(e) => setClaimantEmail(e.target.value)}
                  placeholder="name@campus.edu"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="claim-proof" className="block text-xs font-semibold text-slate-200">
                Proof of Ownership Description *
              </label>
              <textarea
                id="claim-proof"
                rows={4}
                required
                value={proofDescription}
                onChange={(e) => setProofDescription(e.target.value)}
                placeholder="Describe unique hidden contents, serial numbers, scratches, wallpapers, or receipts only the owner would know..."
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-xs text-slate-400">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" aria-hidden="true" />
              <span>
                Your email and student ID are masked in public logs and shared only with campus
                recovery desk staff.
              </span>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl accent-gradient py-3 text-sm font-semibold text-white hover:opacity-95 cursor-pointer"
            >
              Submit Claim Request
            </button>
          </form>
        </section>

        {/* Claims Status & Verification Queue */}
        <section className="rounded-2xl glass-surface p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">
                Claim Status Tracker
              </h2>
              <p className="text-xs text-slate-400">
                Review Pending, Approved, and Rejected recovery requests
              </p>
            </div>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {claims.length} total claims
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {claims.map((claim) => (
              <div
                key={claim.id}
                className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono font-semibold text-slate-200">{claim.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>Item {claim.itemId}</span>
                      <span aria-hidden="true">·</span>
                      <span>{claim.itemLocation}</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold text-white">
                      {claim.itemName}
                    </h3>
                  </div>

                  <ClaimStatusLabel status={claim.status} />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  <strong className="text-slate-200">Ownership Proof:</strong>{' '}
                  {claim.proofDescription}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                  <div>
                    Claimant: <span className="text-slate-200">{claim.claimantName}</span> ·{' '}
                    <span className="font-mono">{maskEmail(claim.claimantEmail)}</span>
                  </div>

                  {claim.status === 'Pending' ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateClaimStatus(claim.id, 'Approved')}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-950/50 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-900/50 cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Approve</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateClaimStatus(claim.id, 'Rejected')}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-500/40 bg-rose-950/50 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-900/50 cursor-pointer"
                      >
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reject</span>
                      </button>
                    </div>
                  ) : (
                    claim.reviewerNote && (
                      <span className="text-xs text-slate-400">{claim.reviewerNote}</span>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
