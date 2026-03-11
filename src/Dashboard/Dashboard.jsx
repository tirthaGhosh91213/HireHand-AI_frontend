import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Positions from './Positions';
import PositionDetails from '../pages/PositionDetails/PositionDetails.jsx'; // Your custom path
import CreatePositionModal from './CreatePositionModal';
import PositionCreatedModal from './PositionCreatedModal';
import PasteJDModal from './PasteJDModal'; // <-- 1. IMPORT ADDED
import { initialPositions } from '../constants/mockData.jsx';

export default function Dashboard({ onLogout, isDarkMode, toggleTheme }) {
  const [activeModal, setActiveModal] = useState(null); 
  const [positions, setPositions] = useState(initialPositions);
  const [newestReqId, setNewestReqId] = useState("");
  
  // State to track if we are viewing a specific position's details
  const [selectedPosition, setSelectedPosition] = useState(null);

  const handleAddPosition = (newPosition) => {
    setPositions([newPosition, ...positions]);
    setNewestReqId(newPosition.id);
    setActiveModal('success');
  };

  // Function to delete a position
  const handleDeletePosition = (idToDelete) => {
    setPositions(positions.filter(pos => pos.id !== idToDelete));
  };

  return (
    <div className="flex h-screen bg-[#f8f9fc] dark:bg-[#0a0f1c] font-sans animate-fade-in relative">
      
      {/* 2. ADDED onPasteJD PROP HERE */}
      <Sidebar 
        onLogout={onLogout} 
        onPasteJD={() => setActiveModal('pasteJD')} 
      />

      {/* Conditional Rendering: Show Details if one is selected, otherwise show the List */}
      {selectedPosition ? (
        <PositionDetails 
          position={selectedPosition}
          onBack={() => setSelectedPosition(null)}
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
        />
      ) : (
        <Positions 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme} 
          onOpenCreateModal={() => setActiveModal('create')}
          positionsData={positions}
          onDeletePosition={handleDeletePosition}     
          onViewDetails={setSelectedPosition}         
        />
      )}

      {/* --- MODALS --- */}

      {activeModal === 'create' && (
        <CreatePositionModal 
          onClose={() => setActiveModal(null)}
          onSuccess={handleAddPosition} 
        />
      )}

      {activeModal === 'success' && (
        <PositionCreatedModal 
          reqId={newestReqId}
          onClose={() => setActiveModal(null)} 
        />
      )}

      {/* 3. ADDED PASTE JD MODAL HERE */}
      {activeModal === 'pasteJD' && (
        <PasteJDModal 
          onClose={() => setActiveModal(null)} 
        />
      )}
    </div>
  );
}