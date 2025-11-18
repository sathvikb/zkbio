'use client';

import { Dataset } from '@/lib/types';

interface DatasetCardProps {
  dataset: Dataset;
  onClick: () => void;
}

export default function DatasetCard({ dataset, onClick }: DatasetCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-[#f7fafc] border-2 border-[#e2e8f0] rounded-lg p-4 mb-3 cursor-pointer transition-all hover:border-[#667eea] hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(102,126,234,0.2)]"
    >
      <div className="font-semibold text-[#2d3748] mb-1">{dataset.name}</div>
      <div className="text-xs text-[#718096] flex gap-4">
        <span>📊 {dataset.samples} samples</span>
        <span>👤 {dataset.owner}</span>
      </div>
      <div className="mt-2">
        {dataset.isVerified && (
          <span className="inline-block py-1 px-2.5 rounded-xl text-[11px] font-semibold bg-[#c6f6d5] text-[#276749] mr-2">
            ✓ Verified
          </span>
        )}
        <span className="inline-block py-1 px-2.5 rounded-xl text-[11px] font-semibold bg-[#fed7d7] text-[#c53030]">
          🔒 ZK Protected
        </span>
      </div>
    </div>
  );
}
