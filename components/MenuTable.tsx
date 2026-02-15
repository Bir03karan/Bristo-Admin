
import React from 'react';
import { MenuItem } from '../types';

interface MenuTableProps {
  items: MenuItem[];
  selectedIds: string[];
  onSelect: (id: string) => void;
  onSelectAll: (checked: boolean) => void;
  onEdit: (item: MenuItem) => void;
  onDelete: (id: string) => void;
  onRestockSchedule: (item: MenuItem) => void;
}

const MenuTable: React.FC<MenuTableProps> = ({ items, selectedIds, onSelect, onSelectAll, onEdit, onDelete, onRestockSchedule }) => {
  const allSelected = items.length > 0 && selectedIds.length === items.length;

  return (
    <div className="bg-white rounded-xl border border-[#cfe7d5] overflow-hidden shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-background-light">
            <th className="px-6 py-4 w-10">
              <input 
                type="checkbox" 
                className="rounded border-[#cfe7d5] text-primary focus:ring-primary"
                checked={allSelected}
                onChange={(e) => onSelectAll(e.target.checked)}
              />
            </th>
            <th className="px-6 py-4 text-xs font-bold text-[#4c9a5f] uppercase tracking-wider">Item Name</th>
            <th className="px-6 py-4 text-xs font-bold text-[#4c9a5f] uppercase tracking-wider">Category</th>
            <th className="px-6 py-4 text-xs font-bold text-[#4c9a5f] uppercase tracking-wider">Price</th>
            <th className="px-6 py-4 text-xs font-bold text-[#4c9a5f] uppercase tracking-wider">Status</th>
            <th className="px-6 py-4 text-xs font-bold text-[#4c9a5f] uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#cfe7d5]">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-primary/5 transition-colors group">
              <td className="px-6 py-4">
                <input 
                  type="checkbox" 
                  className="rounded border-[#cfe7d5] text-primary focus:ring-primary"
                  checked={selectedIds.includes(item.id)}
                  onChange={() => onSelect(item.id)}
                />
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="size-12 rounded-lg bg-cover bg-center shrink-0 border border-[#cfe7d5]" 
                    style={{ backgroundImage: `url(${item.image})` }}
                  ></div>
                  <div>
                    <p className="text-sm font-bold text-[#0d1b11]">{item.name}</p>
                    <p className="text-xs text-[#4c9a5f]">{item.description}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded-full border ${
                  item.category === 'Main Course' ? 'bg-primary/10 text-primary border-primary/20' :
                  item.category === 'Appetizers' ? 'bg-blue-100 text-blue-600 border-blue-200' :
                  item.category === 'Desserts' ? 'bg-purple-100 text-purple-600 border-purple-200' :
                  'bg-orange-100 text-orange-600 border-orange-200'
                }`}>
                  {item.category}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className="text-sm font-bold font-mono">${item.price.toFixed(2)}</span>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <div className={`size-2 rounded-full ${item.status === 'In Stock' ? 'bg-primary' : 'bg-gray-400'}`}></div>
                  <span className={`text-sm font-medium ${item.status === 'In Stock' ? '' : 'text-gray-500'}`}>{item.status}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.status === 'Out of Stock' && (
                    <button 
                      onClick={() => onRestockSchedule(item)}
                      className="p-2 text-[#4c9a5f] hover:text-primary transition-colors" 
                      title="Schedule Restock"
                    >
                      <span className="material-symbols-outlined text-lg">event_repeat</span>
                    </button>
                  )}
                  <button 
                    onClick={() => onEdit(item)}
                    className="p-2 text-[#4c9a5f] hover:text-primary transition-colors" 
                    title="Edit"
                  >
                    <span className="material-symbols-outlined text-lg">edit</span>
                  </button>
                  <button 
                    onClick={() => onDelete(item.id)}
                    className="p-2 text-[#4c9a5f] hover:text-red-500 transition-colors" 
                    title="Delete"
                  >
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="px-6 py-4 bg-background-light border-t border-[#cfe7d5] flex items-center justify-between">
        <p className="text-xs text-[#4c9a5f]">
          Showing <span className="font-bold text-[#0d1b11]">1-{items.length}</span> of <span className="font-bold text-[#0d1b11]">{items.length}</span> items
        </p>
        <div className="flex gap-2">
          <button className="p-1.5 rounded bg-white border border-[#cfe7d5] disabled:opacity-50" disabled>
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </button>
          <button className="px-3 py-1 text-xs font-bold rounded bg-primary text-[#0d1b11]">1</button>
          <button className="px-3 py-1 text-xs font-bold rounded hover:bg-primary/20 transition-colors">2</button>
          <button className="px-3 py-1 text-xs font-bold rounded hover:bg-primary/20 transition-colors">3</button>
          <button className="p-1.5 rounded bg-white border border-[#cfe7d5]">
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuTable;
