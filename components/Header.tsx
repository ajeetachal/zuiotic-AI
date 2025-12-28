
import React from 'react';
import { Bell, Search, Settings, User } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="h-16 border-b border-gray-100 bg-white/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="Search projects or assets..." 
            className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-gray-200 rounded-full py-2 pl-10 pr-4 text-sm transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="text-gray-400 hover:text-black transition-colors">
          <Bell size={20} />
        </button>
        <button className="text-gray-400 hover:text-black transition-colors">
          <Settings size={20} />
        </button>
        <div className="h-8 w-px bg-gray-100 mx-2"></div>
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 overflow-hidden">
             <img src="https://picsum.photos/seed/user/32/32" alt="Avatar" />
          </div>
          <span className="text-sm font-medium hidden sm:block">Maison Atelier</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
