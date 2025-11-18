'use client';

interface HeaderProps {
  onHowItWorksClick: () => void;
}

export default function Header({ onHowItWorksClick }: HeaderProps) {
  return (
    <header className="bg-white/95 p-5 md:p-[20px_30px] rounded-xl mb-[30px] shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div className="flex-1">
        <h1 className="text-2xl text-[#1a202c] mb-1 font-semibold">🧬 ZkBio</h1>
        <p className="text-[#718096] text-md">Collaborate on research. Keep your data yours.</p>
      </div>
      <button
        onClick={onHowItWorksClick}
        className="bg-[#667eea] text-white border-none py-2.5 px-5 rounded-lg text-sm font-semibold cursor-pointer transition-all hover:bg-[#5a67d8] hover:-translate-y-0.5 hover:shadow-[0_4px_8px_rgba(102,126,234,0.3)] flex items-center gap-2 w-full md:w-auto justify-center"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        How It Works
      </button>
    </header>
  );
}
