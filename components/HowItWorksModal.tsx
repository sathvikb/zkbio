'use client';

interface HowItWorksModalProps {
  onClose: () => void;
}

export default function HowItWorksModal({ onClose }: HowItWorksModalProps) {
  const steps = [
    {
      number: 1,
      title: 'Researcher Uploads Data',
      description: 'A researcher uploads their dataset to ZkBio. The data is encrypted and stored securely. Only the researcher controls access to their raw data.'
    },
    {
      number: 2,
      title: 'Zero-Knowledge Proofs Generated',
      description: 'MidnightZK generates cryptographic proofs that verify specific attributes about the data (like sample size, quality scores, compliance) without revealing the actual data itself.'
    },
    {
      number: 3,
      title: 'Collaborators Discover & Verify',
      description: 'Other researchers can browse available datasets and verify their attributes through zero-knowledge proofs. They can confirm data quality and relevance before requesting access.'
    },
    {
      number: 4,
      title: 'Secure Access Request',
      description: 'When a researcher finds relevant data, they request access. The data owner reviews the request and can grant granular permissions based on their trust and collaboration needs.'
    },
    {
      number: 5,
      title: 'Immutable Audit Trail',
      description: "All data access and sharing activities are recorded on Cardano's blockchain, creating a permanent, tamper-proof audit trail for compliance and accountability."
    }
  ];

  const technologies = ['Cardano Blockchain', 'MidnightZK', 'Zero-Knowledge Proofs'];

  return (
    <>
      <div className="text-xl font-semibold text-[#2d3748] mb-5">How ZkBio Works</div>
      
      <div className="mb-5 text-[#4a5568] text-sm leading-relaxed">
        ZkBio uses zero-knowledge proofs on the Cardano blockchain to enable researchers to collaborate 
        and verify data attributes without ever exposing the underlying sensitive information.
      </div>

      <div className="flex flex-col gap-5 mt-5">
        {steps.map((step) => (
          <div key={step.number} className="flex gap-4 items-start">
            <div className="min-w-10 h-10 bg-linear-to-br from-[#667eea] to-[#764ba2] text-white rounded-full flex items-center justify-center font-bold text-lg">
              {step.number}
            </div>
            <div className="flex-1 pt-1">
              <div className="font-semibold text-[#2d3748] mb-1.5 text-base">{step.title}</div>
              <div className="text-[#4a5568] text-sm leading-relaxed">{step.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-[#f0fdf4] rounded-lg border-l-4 border-[#22c55e]">
        <div className="text-[13px] text-[#166534] font-semibold mb-2">✨ Powered By</div>
        <div>
          {technologies.map((tech) => (
            <span
              key={tech}
              className="inline-block bg-[#edf2f7] py-1 px-3 rounded-md text-xs font-semibold text-[#667eea] mr-2 mt-2"
            >
              {tech}
            </span>
          ))}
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
