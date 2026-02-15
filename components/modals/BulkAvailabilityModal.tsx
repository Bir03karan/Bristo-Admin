
import React, { useState } from 'react';
import { MenuItem } from '../../types';

interface BulkAvailabilityModalProps {
  items: MenuItem[];
  onClose: () => void;
  onUpdate: (updates: Record<string, boolean>) => void;
}

const BulkAvailabilityModal: React.FC<BulkAvailabilityModalProps> = ({ items, onClose, onUpdate }) => {
  const [availabilityMap, setAvailabilityMap] = useState<Record<string, boolean>>(
    items.reduce((acc, item) => ({ ...acc, [item.id]: item.status === 'In Stock' }), {})
  );

  const toggleAll = (available: boolean) => {
    const next = { ...availabilityMap };
    Object.keys(next).forEach(id => next[id] = available);
    setAvailabilityMap(next);
  };

  const toggleSingle = (id: string) => {
    setAvailabilityMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl flex flex-col overflow-hidden max-h-[90vh] animate-in zoom-in-95 duration-200">
        <header className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined text-2xl font-bold">inventory_2</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 leading-tight">Bulk Update Availability</h2>
              <p className="text-slate-500 text-sm">{items.length} items selected for modification</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-2">
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <div className="bg-primary/5 px-6 py-6 border-b border-primary/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-slate-900 font-semibold">Global Batch Action</p>
              <p className="text-slate-600 text-sm">Set status for all selected items at once</p>
            </div>
            <div className="inline-flex p-1 bg-slate-200/50 rounded-xl">
              <button 
                onClick={() => toggleAll(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white text-slate-900 rounded-lg shadow-sm font-semibold text-sm transition-all"
              >
                <span className="material-symbols-outlined text-sm">check_circle</span>
                In Stock
              </button>
              <button 
                onClick={() => toggleAll(false)}
                className="flex items-center gap-2 px-4 py-2 text-slate-500 rounded-lg font-medium text-sm hover:text-slate-700 transition-all"
              >
                <span className="material-symbols-outlined text-sm">block</span>
                Out of Stock
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-3 min-h-0">
          {items.map(item => (
            <div key={item.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:border-primary/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg overflow-hidden flex-shrink-0">
                  <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{item.name}</h4>
                  <p className="text-xs text-slate-500">{item.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                  availabilityMap[item.id] ? 'bg-primary/20 text-green-700' : 'bg-slate-200 text-slate-600'
                }`}>
                  {availabilityMap[item.id] ? 'In Stock' : 'Out of Stock'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={availabilityMap[item.id]} 
                    onChange={() => toggleSingle(item.id)}
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-100 px-6 py-6 flex items-center justify-end gap-3 bg-white">
          <button onClick={onClose} className="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">
            Cancel
          </button>
          <button 
            onClick={() => onUpdate(availabilityMap)}
            className="px-8 py-2.5 bg-primary text-slate-900 font-bold text-sm rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary/20"
          >
            Update {items.length} Items
          </button>
        </footer>
      </div>
    </div>
  );
};

export default BulkAvailabilityModal;
