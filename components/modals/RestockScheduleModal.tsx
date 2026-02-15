
import React, { useState } from 'react';
import { MenuItem } from '../../types';

interface RestockScheduleModalProps {
  item: MenuItem;
  onClose: () => void;
  onSave: () => void;
}

const RestockScheduleModal: React.FC<RestockScheduleModalProps> = ({ item, onClose, onSave }) => {
  const [scheduleType, setScheduleType] = useState<'end_of_day' | 'custom' | 'manual'>('custom');
  const [date, setDate] = useState('Oct 24, 2023');
  const [time, setTime] = useState('08:00 AM');
  const [isAutoEnabled, setIsAutoEnabled] = useState(true);

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-[560px] w-full bg-white rounded-xl shadow-2xl overflow-hidden border border-primary/10 animate-in zoom-in-95 duration-200">
        <header className="flex items-center justify-between px-6 py-4 border-b border-primary/10">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-2xl">event_repeat</span>
            <h2 className="text-[#0d1b11] text-xl font-bold leading-tight tracking-tight">Restock Schedule</h2>
          </div>
          <button onClick={onClose} className="flex items-center justify-center rounded-lg h-10 w-10 hover:bg-primary/10 text-[#0d1b11] transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <div className="p-6 space-y-6">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-primary uppercase tracking-wider">Currently Out of Stock</p>
            <p className="text-[#0d1b11] text-3xl font-bold leading-tight">{item.name}</p>
            <p className="text-slate-500 text-sm">Set when this item should be automatically marked as In Stock.</p>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-xl border border-primary/20 bg-primary/5 p-5">
            <div className="flex flex-col gap-1">
              <p className="text-[#0d1b11] text-base font-bold leading-tight">Enable Automatic Restock</p>
              <p className="text-slate-500 text-sm">Automate availability updates</p>
            </div>
            <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none bg-slate-200 p-0.5 transition-colors">
              <input 
                checked={isAutoEnabled} 
                onChange={(e) => setIsAutoEnabled(e.target.checked)}
                className="sr-only peer" 
                type="checkbox" 
              />
              <div className={`h-full w-[27px] rounded-full bg-white shadow-md transform transition-transform duration-200 ${isAutoEnabled ? 'translate-x-[20px] bg-primary' : 'translate-x-0'}`}></div>
              <div className={`absolute inset-0 rounded-full transition-colors ${isAutoEnabled ? 'bg-primary' : 'bg-slate-200'}`}></div>
              <div className={`absolute left-0.5 top-0.5 h-[27px] w-[27px] rounded-full bg-white shadow transition-transform ${isAutoEnabled ? 'translate-x-[20px]' : 'translate-x-0'}`}></div>
            </label>
          </div>

          <div className="space-y-3">
            <h3 className="text-[#0d1b11] text-sm font-bold uppercase tracking-widest px-1">Schedule Options</h3>
            <div className="flex flex-col gap-3">
              <label className={`group flex items-center gap-4 rounded-xl border p-4 cursor-pointer transition-all ${
                scheduleType === 'end_of_day' ? 'border-primary bg-primary/5' : 'border-primary/10 bg-white'
              }`}>
                <div className="flex-1">
                  <p className="text-[#0d1b11] text-base font-semibold">End of Day</p>
                  <p className="text-slate-500 text-sm">Resets automatically at 11:59 PM tonight</p>
                </div>
                <input 
                  checked={scheduleType === 'end_of_day'}
                  onChange={() => setScheduleType('end_of_day')}
                  className="h-5 w-5 border-2 border-slate-300 bg-transparent text-primary checked:border-primary focus:ring-0" 
                  name="restock_type" 
                  type="radio" 
                />
              </label>

              <label className={`group flex flex-col gap-4 rounded-xl border-2 p-4 cursor-pointer transition-all ${
                scheduleType === 'custom' ? 'border-primary bg-primary/5' : 'border-primary/10 bg-white'
              }`}>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <p className="text-[#0d1b11] text-base font-semibold">Custom Date/Time</p>
                    <p className="text-slate-500 text-sm">Set a specific schedule for this item</p>
                  </div>
                  <input 
                    checked={scheduleType === 'custom'}
                    onChange={() => setScheduleType('custom')}
                    className="h-5 w-5 border-2 border-slate-300 bg-transparent text-primary checked:border-primary focus:ring-0" 
                    name="restock_type" 
                    type="radio" 
                  />
                </div>
                {scheduleType === 'custom' && (
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">calendar_today</span>
                      <input 
                        className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" 
                        type="text" 
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </div>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">schedule</span>
                      <input 
                        className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" 
                        type="text" 
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </label>

              <label className={`group flex items-center gap-4 rounded-xl border p-4 cursor-pointer transition-all ${
                scheduleType === 'manual' ? 'border-primary bg-primary/5' : 'border-primary/10 bg-white'
              }`}>
                <div className="flex-1">
                  <p className="text-[#0d1b11] text-base font-semibold">Manual Only</p>
                  <p className="text-slate-500 text-sm">I will manually mark this item as In Stock later</p>
                </div>
                <input 
                  checked={scheduleType === 'manual'}
                  onChange={() => setScheduleType('manual')}
                  className="h-5 w-5 border-2 border-slate-300 bg-transparent text-primary checked:border-primary focus:ring-0" 
                  name="restock_type" 
                  type="radio" 
                />
              </label>
            </div>
          </div>

          <div className="flex gap-3 p-4 bg-amber-50 border border-amber-100 rounded-lg">
            <span className="material-symbols-outlined text-amber-500 text-xl">info</span>
            <p className="text-amber-800 text-xs leading-relaxed">
              This item will remain <strong>Out of Stock</strong> on all digital menus until the scheduled time or until you manually override it.
            </p>
          </div>
        </div>

        <footer className="px-6 py-4 bg-slate-50 flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-primary/10">
          <button onClick={onClose} className="px-6 py-2.5 rounded-lg text-slate-600 font-bold text-sm hover:bg-slate-200 transition-colors">
            Cancel
          </button>
          <button onClick={onSave} className="px-8 py-2.5 rounded-lg bg-primary text-[#0d1b11] font-bold text-sm hover:opacity-90 shadow-lg shadow-primary/20 transition-all">
            Save Schedule
          </button>
        </footer>
      </div>
    </div>
  );
};

export default RestockScheduleModal;
