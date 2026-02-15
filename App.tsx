
import React, { useState, useMemo } from 'react';
import { MenuItem, Category, ModalType, Screen } from './types';
import { INITIAL_MENU_ITEMS } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import MenuTable from './components/MenuTable';
import EditItemModal from './components/modals/EditItemModal';
import BulkPriceModal from './components/modals/BulkPriceModal';
import BulkAvailabilityModal from './components/modals/BulkAvailabilityModal';
import RestockScheduleModal from './components/modals/RestockScheduleModal';
import MenuInsights from './components/MenuInsights';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('Dashboard');
  const [items, setItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<Category | 'All Items'>('All Items');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal state
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesTab = activeTab === 'All Items' || item.category === activeTab;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [items, activeTab, searchQuery]);

  const stats = useMemo(() => {
    const total = items.length;
    const outOfStock = items.filter(i => i.status === 'Out of Stock').length;
    const avgPrice = items.reduce((acc, i) => acc + i.price, 0) / (items.length || 1);
    return { total, outOfStock, avgPrice };
  }, [items]);

  const handleSelectItem = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(filteredItems.map(i => i.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleDeleteItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
    setSelectedIds(prev => prev.filter(i => i !== id));
  };

  const handleSaveItem = (item: MenuItem) => {
    setItems(prev => {
      const exists = prev.find(i => i.id === item.id);
      if (exists) {
        return prev.map(i => i.id === item.id ? item : i);
      }
      return [item, ...prev];
    });
    setActiveModal(null);
  };

  return (
    <div className="flex min-h-screen bg-background-light text-[#0d1b11]">
      <Sidebar currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      
      <main className="flex-1 ml-64 p-8 transition-all duration-300">
        {currentScreen === 'Dashboard' ? (
          <Dashboard menuItems={items} />
        ) : currentScreen === 'Menu Management' ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Header 
              activeCount={items.length} 
              selectedCount={selectedIds.length}
              onAddNew={() => {
                setEditingItem(null);
                setActiveModal('edit');
              }}
              onBulkPrice={() => setActiveModal('bulkPrice')}
              onBulkAvailability={() => setActiveModal('bulkAvailability')}
            />

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
              <div className="xl:col-span-2 space-y-6">
                <div className="bg-white p-4 rounded-xl border border-[#cfe7d5] shadow-sm">
                  <div className="flex flex-col lg:flex-row gap-4">
                    <div className="relative flex-1">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#4c9a5f]">search</span>
                      <input 
                        className="w-full pl-10 pr-4 py-2.5 bg-background-light border-none rounded-lg focus:ring-2 focus:ring-primary text-sm transition-all" 
                        placeholder="Search for dishes, ingredients, or ID..." 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-2">
                      <button className="flex items-center gap-2 px-4 py-2.5 bg-background-light rounded-lg text-sm font-medium hover:bg-primary/10 transition-colors border border-transparent hover:border-primary/20">
                        <span className="material-symbols-outlined text-sm">filter_list</span>
                        Filter
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2.5 bg-background-light rounded-lg text-sm font-medium hover:bg-primary/10 transition-colors border border-transparent hover:border-primary/20">
                        <span className="material-symbols-outlined text-sm">sort</span>
                        Sort
                      </button>
                    </div>
                  </div>
                </div>

                <div className="border-b border-[#cfe7d5]">
                  <div className="flex gap-8 overflow-x-auto no-scrollbar">
                    {['All Items', 'Appetizers', 'Main Course', 'Desserts', 'Beverages'].map((tab) => (
                      <button 
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`pb-3 text-sm transition-all relative shrink-0 ${activeTab === tab ? 'font-bold text-[#0d1b11]' : 'font-medium text-[#4c9a5f] hover:text-[#0d1b11]'}`}
                      >
                        {tab}
                        {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary animate-in fade-in duration-300"></div>}
                      </button>
                    ))}
                  </div>
                </div>

                <MenuTable 
                  items={filteredItems}
                  selectedIds={selectedIds}
                  onSelect={handleSelectItem}
                  onSelectAll={handleSelectAll}
                  onEdit={(item) => {
                    setEditingItem(item);
                    setActiveModal('edit');
                  }}
                  onDelete={handleDeleteItem}
                  onRestockSchedule={(item) => {
                    setEditingItem(item);
                    setActiveModal('restock');
                  }}
                />
              </div>

              <div className="space-y-6">
                <MenuInsights menuItems={items} />
                <StatsCards stats={stats} />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-[#4c9a5f] py-20">
            <span className="material-symbols-outlined text-6xl mb-4">construction</span>
            <h2 className="text-2xl font-bold">{currentScreen} is coming soon</h2>
            <p>We are currently cooking up this feature for you.</p>
          </div>
        )}
      </main>

      {/* Modals */}
      {activeModal === 'edit' && (
        <EditItemModal 
          item={editingItem}
          onClose={() => setActiveModal(null)}
          onSave={handleSaveItem}
          onDelete={handleDeleteItem}
        />
      )}

      {activeModal === 'bulkPrice' && (
        <BulkPriceModal 
          items={items.filter(i => selectedIds.includes(i.id))}
          onClose={() => setActiveModal(null)}
          onUpdate={(updatedItems) => {
            setItems(prev => prev.map(item => {
              const updated = updatedItems.find(u => u.id === item.id);
              return updated || item;
            }));
            setActiveModal(null);
            setSelectedIds([]);
          }}
        />
      )}

      {activeModal === 'bulkAvailability' && (
        <BulkAvailabilityModal 
          items={items.filter(i => selectedIds.includes(i.id))}
          onClose={() => setActiveModal(null)}
          onUpdate={(updatesMap) => {
            setItems(prev => prev.map(item => 
              updatesMap[item.id] !== undefined 
                ? { ...item, status: updatesMap[item.id] ? 'In Stock' : 'Out of Stock', availability: updatesMap[item.id] } 
                : item
            ));
            setActiveModal(null);
            setSelectedIds([]);
          }}
        />
      )}

      {activeModal === 'restock' && editingItem && (
        <RestockScheduleModal 
          item={editingItem}
          onClose={() => setActiveModal(null)}
          onSave={() => setActiveModal(null)}
        />
      )}
    </div>
  );
};

export default App;
