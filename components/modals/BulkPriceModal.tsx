
import React, { useState } from 'react';
import { MenuItem } from '../../types';

interface BulkPriceModalProps {
  items: MenuItem[];
  onClose: () => void;
  onUpdate: (items: MenuItem[]) => void;
}

const BulkPriceModal: React.FC<BulkPriceModalProps> = ({ items, onClose, onUpdate }) => {
  const [adjustmentType, setAdjustmentType] = useState<'Percentage' | 'Fixed'>('Percentage');
  const [adjustmentValue, setAdjustmentValue] = useState<string>('10');
  const [localItems, setLocalItems] = useState<MenuItem[]>(items);

  const applyAdjustment = () => {
    const value = parseFloat(adjustmentValue);
    if (isNaN(value)) return;

    const updated = localItems.map(item => {
      let newPrice = item.price;
      if (adjustmentType === 'Percentage') {
        newPrice = item.price * (1 + value / 100);
      } else {
        newPrice = item.price + value;
      }
      return { ...item, price: Math.max(0, newPrice) };
    });
    setLocalItems(updated);
  };

  const handlePriceChange = (id: string, value: string) => {
    const price = parseFloat(value);
    setLocalItems(prev => prev.map(item => item.id === id ? { ...item, price: isNaN(price) ? 0 : price } : item));
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative z-10 w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-[#cfe7d5] flex items-center justify-between bg-white">
          <div>
            <h2 className="text-xl font-bold text-[#0d1b11]">Bulk Edit Prices</h2>
            <p className="text-sm text-[#4c9a5f] mt-1">Adjust prices for {items.length} selected items.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <span className="material-symbols-outlined text-gray-500">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <section className="bg-[#f8fcf9] p-5 rounded-lg border border-[#cfe7d5]">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">bolt</span>
              <h3 className="text-base font-semibold text-[#0d1b11]">Quick Global Adjustment</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-[#0d1b11]">Adjustment Type</label>
                <select 
                  className="form-select w-full rounded-lg border-[#cfe7d5] bg-white text-[#0d1b11] focus:ring-primary focus:border-primary"
                  value={adjustmentType}
                  onChange={(e) => setAdjustmentType(e.target.value as any)}
                >
                  <option value="Percentage">Percentage (%)</option>
                  <option value="Fixed">Fixed Amount ($)</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-[#0d1b11]">Value (e.g. 10 or -1.50)</label>
                <div className="relative">
                  <input 
                    className="form-input w-full rounded-lg border-[#cfe7d5] bg-white text-[#0d1b11] focus:ring-primary focus:border-primary pl-4 pr-10" 
                    placeholder="10" 
                    type="text"
                    value={adjustmentValue}
                    onChange={(e) => setAdjustmentValue(e.target.value)}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{adjustmentType === 'Percentage' ? '%' : '$'}</span>
                </div>
              </div>
              <button 
                onClick={applyAdjustment}
                className="bg-primary hover:bg-primary/90 text-[#0d1b11] font-bold py-2.5 px-6 rounded-lg transition-all flex items-center justify-center gap-2 h-[42px]"
              >
                Apply to All
              </button>
            </div>
          </section>

          <div className="overflow-x-auto rounded-lg border border-[#cfe7d5]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f8fcf9] border-b border-[#cfe7d5]">
                  <th className="px-4 py-3 text-sm font-semibold text-[#0d1b11]">Item Details</th>
                  <th className="px-4 py-3 text-sm font-semibold text-[#0d1b11]">Category</th>
                  <th className="px-4 py-3 text-sm font-semibold text-[#0d1b11]">New Price ($)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#cfe7d5]">
                {localItems.map((item) => {
                  const original = items.find(i => i.id === item.id);
                  const diff = item.price - (original?.price || 0);
                  const pct = original ? (diff / original.price) * 100 : 0;
                  
                  return (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded bg-gray-100 flex-shrink-0 overflow-hidden">
                            <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
                          </div>
                          <span className="font-medium text-[#0d1b11]">{item.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-[#4c9a5f]">{item.category}</td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col gap-1">
                          <input 
                            className="form-input w-28 rounded border-[#cfe7d5] bg-white text-[#0d1b11] focus:ring-primary focus:border-primary text-sm p-2" 
                            step="0.01" 
                            type="number" 
                            value={item.price.toFixed(2)}
                            onChange={(e) => handlePriceChange(item.id, e.target.value)}
                          />
                          {diff !== 0 && (
                            <span className={`text-[10px] font-bold ${diff > 0 ? 'text-primary' : 'text-red-500'}`}>
                              {diff > 0 ? '+' : ''}{pct.toFixed(0)}% (${Math.abs(diff).toFixed(2)})
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#cfe7d5] bg-gray-50 flex items-center justify-between">
          <div className="text-sm text-[#4c9a5f]">
            <span className="font-semibold text-[#0d1b11]">{items.length} items</span> selected for update
          </div>
          <div className="flex gap-3">
            <button onClick={onClose} className="px-5 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-200 rounded-lg transition-colors">
              Cancel
            </button>
            <button 
              onClick={() => onUpdate(localItems)}
              className="px-6 py-2 text-sm font-bold bg-primary hover:bg-primary/90 text-[#0d1b11] rounded-lg shadow-md shadow-primary/20 transition-all flex items-center gap-2"
            >
              <span>Update Prices</span>
              <span className="material-symbols-outlined text-sm">check_circle</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkPriceModal;
