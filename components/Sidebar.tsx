
import React from 'react';
import { Screen } from '../types';

interface SidebarProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentScreen, onNavigate }) => {
  const navItems: { icon: string, label: Screen }[] = [
    { icon: 'dashboard', label: 'Dashboard' },
    { icon: 'menu_book', label: 'Menu Management' },
    { icon: 'orders', label: 'Orders' },
    { icon: 'analytics', label: 'Analytics' },
    { icon: 'settings', label: 'Settings' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-[#cfe7d5] flex flex-col fixed h-full z-10 transition-colors duration-300">
      <div className="p-6 flex items-center gap-3">
        <div className="size-10 rounded-full bg-primary flex items-center justify-center text-[#0d1b11] shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined font-bold">restaurant</span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-[#0d1b11] text-base font-bold leading-none">Bistro Admin</h1>
          <p className="text-primary text-xs font-medium">Restaurant Owner</p>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <button 
            key={item.label}
            onClick={() => onNavigate(item.label)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
              currentScreen === item.label 
                ? 'bg-primary/20 text-[#0d1b11]' 
                : 'text-[#4c9a5f] hover:bg-primary/10 hover:translate-x-1'
            }`}
          >
            <span className={`material-symbols-outlined ${currentScreen === item.label ? 'font-bold' : ''}`}>
              {item.icon}
            </span>
            <span className={`text-sm ${currentScreen === item.label ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      <div className="p-4 space-y-4 border-t border-[#cfe7d5]">
        <div className="flex items-center gap-3 p-2 bg-background-light rounded-xl border border-transparent hover:border-primary/10 transition-all cursor-pointer">
          <div className="size-9 rounded-full bg-cover bg-center border border-primary/20" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBsf3jw4hCI3Ts-DOb1yfie-XCW1zlDOElz2xhOxsjF5Jv_E41sNNKKRrTPCdVai3YVwODHKypsZGq1zos1Mo9xQgN_gLZuofNK-gpVGzZiqu3-I6zD9jvkWIgcQyHFwkFmjEQXMPsS7MXNMJ9qWqNj5xmX0JzjgbcsUb5ycQllkQ1rkzO1x75MkDP2ZR278WivGsPy889KoRoJvEFImIX__xa9GP0GFK8j05blkRXWVtkCg8wsRUxYG4ZpHNRDYFTYZPZ1h2S37g')" }}></div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-bold truncate">Alex Chen</span>
            <span className="text-[10px] text-[#4c9a5f] truncate font-medium uppercase tracking-tight">Manager Account</span>
          </div>
          <span className="material-symbols-outlined text-sm text-gray-400 ml-auto">more_vert</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
