'use client';

import { Dataset } from '@/lib/types';

interface DatasetModalProps {
  dataset: Dataset;
  onClose: () => void;
}

export default function DatasetModal({ dataset, onClose }: DatasetModalProps) {
  return (
    <>
      <div className="text-xl font-semibold text-[#2d3748] mb-5">{dataset.name}</div>
      
      <div className="mb-5">
        <div className="flex justify-between mb-2.5">
          <span className="text-[#718096] text-sm">Owner</span>
          <span className="font-semibold text-[#2d3748]">{dataset.owner}</span>
        </div>
        <div className="flex justify-between mb-2.5">
          <span className="text-[#718096] text-sm">Type</span>
          <span className="font-semibold text-[#2d3748]">{dataset.type}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#718096] text-sm">Samples</span>
          <span className="font-semibold text-[#2d3748]">{dataset.samples}</span>
        </div>
      </div>

      <div className="bg-[#edf2f7] border-l-4 border-[#667eea] p-4 rounded-md my-4">
        <div className="text-xs text-[#718096] font-semibold uppercase mb-2">
          Zero-Knowledge Proof Hash
        </div>
        <div className="font-mono text-[13px] text-[#2d3748] break-all">{dataset.proof}</div>
      </div>

      <div className="mt-5">
        <div className="font-semibold text-[#2d3748] mb-2.5">
          Verifiable Attributes (without revealing data)
        </div>
        {dataset.attributes.map((attr, index) => (
          <div
            key={index}
            className="py-2 px-3 bg-[#f7fafc] rounded-md mb-1.5 text-[13px] text-[#4a5568]"
          >
            ✓ {attr}
          </div>
        ))}
      </div>

      <div className="mt-5 p-4 bg-[#fef5e7] rounded-lg border-l-4 border-[#f59e0b]">
        <div className="text-xs text-[#92400e] font-semibold">🔒 PRIVACY GUARANTEE</div>
        <div className="text-[13px] text-[#78350f] mt-1">
          Original data remains encrypted. Only statistical proofs are visible.
        </div>
      </div>

      <button
        onClick={onClose}
        className="bg-[#e2e8f0] text-[#2d3748] py-2.5 px-5 border-none rounded-md cursor-pointer font-semibold mt-5 w-full hover:bg-[#cbd5e0]"
      >
        Close
      </button>
    </>
  );
}
