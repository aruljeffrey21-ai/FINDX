import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  GitCompareArrows,
  PackageCheck,
  SearchCheck,
  XCircle,
} from 'lucide-react';
import { ClaimStatus, ItemStatus, ItemType } from '../types';

export function ItemTypeLabel({ type }: { type: ItemType }) {
  if (type === 'lost') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Lost</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300">
      <SearchCheck className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Found</span>
    </span>
  );
}

export function ItemStatusLabel({ status }: { status: ItemStatus }) {
  switch (status) {
    case 'Matched':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-300">
          <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
          <span>AI Matched</span>
        </span>
      );
    case 'Claimed':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Claim Pending</span>
        </span>
      );
    case 'Recovered':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
          <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Recovered</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
          <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
          <span>Active</span>
        </span>
      );
  }
}

export function ClaimStatusLabel({ status }: { status: ClaimStatus }) {
  switch (status) {
    case 'Approved':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Approved</span>
        </span>
      );
    case 'Rejected':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-300">
          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Rejected</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Pending</span>
        </span>
      );
  }
}
