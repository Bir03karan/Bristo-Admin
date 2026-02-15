
import React from 'react';

interface HeaderProps {
  activeCount: number;
  selectedCount: number;
  onAddNew: () => void;
  onBulkPrice: () => void;
  onBulkAvailability: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeCount, selectedCount, onAddNew, onBulkPrice, onBulkAvailability }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
      <div>
        <h2 className="text-3xl font-black text-[#0d1b11] tracking-tight">Menu Management</h2>
        <p className="text-[#4c9a5f] text-sm">Manage {activeCount} active items across your restaurant menu.</p>
      </div>

      <div className="flex items-center gap-3">
        {selectedCount > 0 && (
          <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-lg border border-[#cfe7d5] shadow-sm animate-in fade-in slide-in-from-right-4">
            <span className="text-sm font-medium text-[#4c9a5f]">
              <span className="font-bold text-[#0d1b11]">{selectedCount}</span> items selected
            </span>
            <div className="h-4 w-[1px] bg-[#cfe7d5]"></div>
            <div className="flex gap-2">
              <button 
                onClick={onBulkPrice}
                className="flex items-center gap-1 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
              >
                <span className="material-symbols-outlined text-lg">payments</span>
                Prices
              </button>
              <button 
                onClick={onBulkAvailability}
                className="flex items-center gap-1 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
              >
                <span className="material-symbols-outlined text-lg">inventory_2</span>
                Stock
              </button>
            </div>
          </div>
        )}
        
        <button 
          onClick={onAddNew}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-[#0d1b11] font-bold px-6 py-2.5 rounded-lg transition-all shadow-lg shadow-primary/20"
        >
          <span className="material-symbols-outlined">add</span>
          Add New Item
        </button>
      </div>
    </div>
  );
};

export default Header;
