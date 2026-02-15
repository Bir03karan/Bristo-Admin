
import React from 'react';

interface StatsProps {
  stats: {
    total: number;
    outOfStock: number;
    avgPrice: number;
  };
}

const StatsCards: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      <div className="bg-primary/10 border border-primary/20 p-6 rounded-xl">
        <div className="flex items-center justify-between mb-4">
          <span className="material-symbols-outlined text-primary bg-primary/20 p-2 rounded-lg">inventory_2</span>
          <span className="text-xs font-bold text-primary uppercase">+2 this week</span>
        </div>
        <p className="text-2xl font-black text-[#0d1b11]">{stats.total}</p>
        <p className="text-sm text-[#4c9a5f]">Total Menu Items</p>
      </div>

      <div className="bg-white border border-[#cfe7d5] p-6 rounded-xl shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="material-symbols-outlined text-amber-500 bg-amber-100 p-2 rounded-lg">warning</span>
          <span className="text-xs font-bold text-amber-600 uppercase">Action Needed</span>
        </div>
        <p className="text-2xl font-black text-[#0d1b11]">{stats.outOfStock}</p>
        <p className="text-sm text-[#4c9a5f]">Items Out of Stock</p>
      </div>

      <div className="bg-white border border-[#cfe7d5] p-6 rounded-xl shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="material-symbols-outlined text-blue-500 bg-blue-100 p-2 rounded-lg">payments</span>
          <span className="text-xs font-bold text-blue-600 uppercase">Avg Price</span>
        </div>
        <p className="text-2xl font-black text-[#0d1b11]">${stats.avgPrice.toFixed(2)}</p>
        <p className="text-sm text-[#4c9a5f]">Across All Categories</p>
      </div>
    </div>
  );
};

export default StatsCards;
