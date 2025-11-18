export interface Dataset {
  id: string;
  name: string;
  owner: string;
  samples: string;
  type: string;
  proof: string;
  attributes: string[];
  isVerified?: boolean;
}

export interface Researcher {
  id: string;
  name: string;
  role: string;
  initials: string;
  hasAccess: boolean;
}

export type ModalType = 'dataset' | 'howItWorks' | null;