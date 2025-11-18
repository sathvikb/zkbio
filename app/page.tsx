'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import DatasetCard from '@/components/DatasetCard';
import ResearcherCard from '@/components/ResearcherCard';
import StatsDisplay from '@/components/StatsDisplay';
import Modal from '@/components/Modal';
import DatasetModal from '@/components/DatasetModal';
import HowItWorksModal from '@/components/HowItWorksModal';
import { datasets, researchers } from '@/lib/data';
import { Dataset, ModalType } from '@/lib/types';

export default function Home() {
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);

  const handleDatasetClick = (dataset: Dataset) => {
    setSelectedDataset(dataset);
    setModalType('dataset');
  };

  const handleHowItWorksClick = () => {
    setModalType('howItWorks');
  };

  const handleCloseModal = () => {
    setModalType(null);
    setSelectedDataset(null);
  };

  const handleRequestAccess = () => {
    alert(
      '🔐 Access request sent!\n\nZero-knowledge proof verification initiated.\nYou will be notified once the data owner approves your request.'
    );
  };

  return (
    <div className="container no-scrollbar">
      <Header onHowItWorksClick={handleHowItWorksClick} />

      <div className="main-grid">
        {/* Available Datasets */}
        <div className="card">
          <div className="card-title">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Available Datasets
          </div>

          {Object.values(datasets).map((dataset) => (
            <DatasetCard
              key={dataset.id}
              dataset={dataset}
              onClick={() => handleDatasetClick(dataset)}
            />
          ))}
        </div>

        {/* Active Researchers */}
        <div className="card">
          <div className="card-title">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            Researchers
          </div>

          {researchers.map((researcher) => (
            <ResearcherCard
              key={researcher.id}
              researcher={researcher}
              onRequestAccess={handleRequestAccess}
            />
          ))}

          <StatsDisplay />
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={modalType === 'dataset'} onClose={handleCloseModal}>
        {selectedDataset && (
          <DatasetModal dataset={selectedDataset} onClose={handleCloseModal} />
        )}
      </Modal>

      <Modal isOpen={modalType === 'howItWorks'} onClose={handleCloseModal}>
        <HowItWorksModal onClose={handleCloseModal} />
      </Modal>
    </div>
  );
}