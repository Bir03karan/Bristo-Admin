
import React, { useState, useEffect } from 'react';
import { MenuItem } from '../types';
import { GoogleGenAI } from "@google/genai";

interface DashboardProps {
  menuItems: MenuItem[];
}

const Dashboard: React.FC<DashboardProps> = ({ menuItems }) => {
  const [executiveSummary, setExecutiveSummary] = useState<string>("Chef Gemini is reviewing today's metrics...");
  const [isSummaryLoading, setIsSummaryLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      setIsSummaryLoading(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const menuStatus = menuItems.map(i => `${i.name} (${i.status})`).join(', ');
        const prompt = `Act as an elite restaurant manager. Here is the current status of the menu: ${menuStatus}. 
        Provide a 2-sentence executive briefing. The first sentence should welcome Chef Chen and summarize the morning's mood. 
        The second sentence should highlight one specific operational priority based on stock or trends. Be professional yet warm.`;

        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: prompt,
        });

        if (response.text) {
          setExecutiveSummary(response.text.trim());
        }
      } catch (error) {
        setExecutiveSummary("Good morning, Chef Chen. The kitchen is prepped and ready for service. Operational efficiency is at peak levels today.");
      } finally {
        setIsSummaryLoading(false);
      }
    };

    fetchSummary();
  }, [menuItems.length]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Section */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-black text-[#0d1b11] tracking-tight">Good Morning, Chef Chen</h2>
          <p className="text-[#4c9a5f] font-medium">Bistro Admin Dashboard • Tuesday, Oct 24</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-[#cfe7d5] text-[#0d1b11] font-bold px-4 py-2 rounded-lg transition-all hover:bg-gray-50 shadow-sm">
            <span className="material-symbols-outlined text-sm">download</span>
            Export Daily Report
          </button>
          <button className="flex items-center gap-2 bg-[#0d1b11] text-white font-bold px-4 py-2 rounded-lg transition-all hover:brightness-125 shadow-sm">
            <span className="material-symbols-outlined text-sm">print</span>
            Print Kitchen Copy
          </button>
        </div>
      </section>

      {/* AI Pulse Card */}
      <div className="bg-[#0d1b11] text-white p-8 rounded-2xl shadow-xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <span className="material-symbols-outlined text-9xl">auto_awesome</span>
        </div>
        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">psychology</span>
            <span className="text-xs font-black uppercase tracking-widest text-primary">Gemini Executive Summary</span>
          </div>
          <p className={`text-xl font-medium leading-relaxed transition-opacity duration-500 ${isSummaryLoading ? 'opacity-50' : 'opacity-100'}`}>
            {isSummaryLoading ? "Gathering data for your briefing..." : executiveSummary}
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column - Real-time Stats */}
        <div className="xl:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-[#cfe7d5] shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[#4c9a5f] text-xs font-bold uppercase tracking-wider mb-1">Today's Revenue</p>
                <p className="text-3xl font-black text-[#0d1b11]">$4,821.50</p>
                <p className="text-xs text-primary font-bold mt-1">+12.5% vs yesterday</p>
              </div>
              <div className="p-4 bg-primary/10 rounded-full text-primary">
                <span className="material-symbols-outlined text-3xl">trending_up</span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-[#cfe7d5] shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[#4c9a5f] text-xs font-bold uppercase tracking-wider mb-1">Total Orders</p>
                <p className="text-3xl font-black text-[#0d1b11]">142</p>
                <p className="text-xs text-amber-500 font-bold mt-1">8 pending delivery</p>
              </div>
              <div className="p-4 bg-amber-50 rounded-full text-amber-500">
                <span className="material-symbols-outlined text-3xl">receipt_long</span>
              </div>
            </div>
          </div>

          {/* Activity Chart Simulation */}
          <div className="bg-white p-8 rounded-xl border border-[#cfe7d5] shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-black text-[#0d1b11]">Peak Service Activity</h3>
              <div className="flex gap-2 text-xs font-bold text-[#4c9a5f]">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-primary"></div> Dine-in</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#0d1b11]"></div> Takeout</span>
              </div>
            </div>
            <div className="h-48 flex items-end justify-between gap-2 px-4">
              {[35, 65, 45, 85, 100, 75, 45, 60, 90, 70, 50, 40].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col gap-1 items-center">
                   <div className="w-full bg-primary/20 rounded-t relative group cursor-help" style={{ height: `${h}%` }}>
                      <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t"></div>
                   </div>
                   <span className="text-[10px] text-[#4c9a5f] mt-2">{i+8}h</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Top Items & Feed */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-xl border border-[#cfe7d5] shadow-sm">
            <h3 className="text-lg font-black text-[#0d1b11] mb-6">Popular Today</h3>
            <div className="space-y-4">
              {menuItems.slice(0, 3).map(item => (
                <div key={item.id} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-lg bg-cover bg-center shrink-0" style={{ backgroundImage: `url(${item.image})` }}></div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-bold text-[#0d1b11] truncate">{item.name}</p>
                    <div className="flex justify-between items-end">
                       <span className="text-xs text-[#4c9a5f]">Sold 42 times</span>
                       <span className="text-xs font-bold text-primary">+$820.00</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-xs font-bold text-[#4c9a5f] border border-dashed border-[#cfe7d5] rounded-lg hover:border-primary hover:text-primary transition-all">
              View Analytics Report
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#cfe7d5] shadow-sm">
            <h3 className="text-lg font-black text-[#0d1b11] mb-6">Recent Activity</h3>
            <div className="space-y-6">
               {[
                 { action: 'New Order', user: 'Table 4', time: '2m ago', icon: 'shopping_cart', color: 'text-primary bg-primary/10' },
                 { action: 'Out of Stock', user: 'Classic Burger', time: '15m ago', icon: 'error_outline', color: 'text-amber-500 bg-amber-50' },
                 { action: 'Price Updated', user: 'Alex Chen', time: '1h ago', icon: 'edit', color: 'text-blue-500 bg-blue-50' },
               ].map((act, i) => (
                 <div key={i} className="flex gap-4">
                   <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${act.color}`}>
                     <span className="material-symbols-outlined text-lg">{act.icon}</span>
                   </div>
                   <div className="flex-1">
                     <div className="flex justify-between items-start">
                       <p className="text-sm font-bold text-[#0d1b11]">{act.action}</p>
                       <span className="text-[10px] text-[#4c9a5f] font-medium">{act.time}</span>
                     </div>
                     <p className="text-xs text-[#4c9a5f]">{act.user}</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
