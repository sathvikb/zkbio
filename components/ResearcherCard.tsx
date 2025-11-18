'use client';

import { Researcher } from '@/lib/types';

interface ResearcherCardProps {
  researcher: Researcher;
  onRequestAccess: () => void;
}

export default function ResearcherCard({ researcher, onRequestAccess }: ResearcherCardProps) {
  return (
    <div className="flex items-center gap-3 p-3 bg-[#f7fafc] rounded-lg mb-2.5">
      <div className="w-10 h-10 rounded-full bg-linear-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white font-semibold text-base">
        {researcher.initials}
      </div>
      <div className="flex-1">
        <div className="font-semibold text-[#2d3748] text-sm">{researcher.name}</div>
        <div className="text-xs text-[#718096]">{researcher.role}</div>
      </div>
      {researcher.hasAccess ? (
        <button className="py-2 px-4 border-none rounded-md text-xs font-semibold bg-[#48bb78] text-white cursor-default">
          Access Granted
        </button>
      ) : (
        <button
          onClick={onRequestAccess}
          className="py-2 px-4 border-none rounded-md text-xs font-semibold cursor-pointer transition-all bg-[#667eea] text-white hover:bg-[#5a67d8]"
        >
          Request Access
        </button>
      )}
    </div>
  );
}
