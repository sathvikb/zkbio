import { Dataset, Researcher } from './types';

export const datasets: Record<string, Dataset> = {
  dataset1: {
    id: 'dataset1',
    name: 'Protein Interaction Study Alpha',
    owner: 'Dr. Kumar',
    samples: '2,847',
    type: 'Protein Analysis',
    proof: 'zk1x7a9f2e8d3c5b4a6e9f1d8c2b5a3e7f9d4c6b8a1e3f5d7c9b2a4e6f8d1c3b5a7e9',
    attributes: [
      'Total protein sequences: 2,847 verified entries',
      'Interaction confidence score: >0.85 for 94% of pairs',
      'Species coverage: H. sapiens, M. musculus, D. melanogaster',
      'Experimental methods: Y2H, Co-IP, TAP-MS validated',
      'Data completeness: 98.2% complete records',
      'Molecular weight range: 10-250 kDa verified',
      'FHIR compliance: Full adherence to HL7 standards',
      'Quality control: Passed automated validation checks'
    ]
  },
  dataset2: {
    id: 'dataset2',
    name: 'Molecular Compound Analysis',
    owner: 'Dr. Gopikrishna',
    samples: '1,523',
    type: 'Chemical Compounds',
    proof: 'zk2b8c9d1e4f6a7b2c8d3e9f5a1b7c4d6e8f2a9b1c5d7e3f9a6b8c2d4e1f7a9b3c5',
    attributes: [
      'Unique compounds characterized: 1,523',
      'Purity verification: >98% for all compounds',
      'Synthesis method: Organocatalysis pathway validated',
      'Solubility data: Aqueous and organic solvents tested',
      'Molecular weight: 150-850 g/mol range verified',
      "Bioavailability prediction: Lipinski's rule compliance 87%",
      'Toxicity screening: LD50 values documented',
      'Stability testing: 6-month data at multiple temperatures',
      'ChEMBL cross-reference: 92% compounds mapped',
      'Green chemistry score: Average 7.2/10'
    ]
  },
  dataset3: {
    id: 'dataset3',
    name: 'Clinical Trial Dataset Beta',
    owner: 'Dr. Kumar',
    samples: '892',
    type: 'Clinical Data',
    proof: 'zk3c5d7e9f2a4b6c8d1e3f5a7b9c2d4e6f8a1b3c5d7e9f2a4b6c8d1e3f5a7b9c2d4',
    isVerified: true,
    attributes: [
      'Total participants enrolled: 892 subjects',
      'Age distribution: 18-75 years, median 42',
      'Gender ratio: 48% male, 52% female verified',
      'Treatment arms: 3 groups (placebo + 2 dosages)',
      'Primary endpoint achieved: 76% efficacy rate',
      'Adverse events: Grade 1-2 only, <5% incidence',
      'Follow-up completion: 94% retention rate',
      'IRB approval: Multi-center ethics clearance obtained',
      'HIPAA compliance: De-identification validated',
      'Biomarker data: Complete for 87% of participants',
      'Statistical power: >0.90 for primary outcome',
      'Data monitoring: Independent DSMB oversight confirmed'
    ]
  }
};

export const researchers: Researcher[] = [
  {
    id: 'researcher1',
    name: 'Dr. K. Anil Kumar',
    role: 'Industrial Research • 30+ years',
    initials: 'AK',
    hasAccess: true
  },
  {
    id: 'researcher2',
    name: 'Dr. G. Gopikrishna',
    role: 'Organic Chemistry • 23+ years',
    initials: 'GG',
    hasAccess: false
  }
];
