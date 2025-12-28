
import React from 'react';
import { StudioMode } from '../types';
import { 
  Shirt, 
  Palette, 
  Users, 
  Camera, 
  Layers 
} from 'lucide-react';

interface SidebarProps {
  currentMode: StudioMode;
  onModeChange: (mode: StudioMode) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentMode, onModeChange }) => {
  const menuItems = [
    { id: 'try-on', label: 'Virtual Try-On', icon: <Shirt size={20} /> },
    { id: 'color-swap', label: 'Texture & Color', icon: <Palette size={20} /> },
    { id: 'model-gen', label: 'Model Studio', icon: <Users size={20} /> },
    { id: 'angle-shift', label: 'Camera Control', icon: <Camera size={20} /> },
  ];

  return (
    <aside className="w-20 lg:w-64 border-r border-gray-100 bg-white flex flex-col h-full z-10">
      <div className="p-6 border-b border-gray-50 flex items-center gap-3">
        <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white font-bold text-lg">Z</div>
        <span className="hidden lg:block font-serif text-xl tracking-tight font-bold">ZUIOTIC AI</span>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <p className="hidden lg:block px-2 text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-4">Studio Tools</p>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onModeChange(item.id as StudioMode)}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group ${
              currentMode === item.id 
              ? 'bg-black text-white shadow-lg' 
              : 'text-gray-500 hover:bg-gray-50 hover:text-black'
            }`}
          >
            <span className={`${currentMode === item.id ? 'text-white' : 'text-gray-400 group-hover:text-black'}`}>
              {item.icon}
            </span>
            <span className="hidden lg:block text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-gray-50">
        <div className="hidden lg:block bg-gray-50 rounded-xl p-4">
          <p className="text-xs font-semibold text-gray-400 mb-1">PRO PLAN</p>
          <p className="text-[10px] text-gray-500 mb-3">Infinite photoshoot tokens</p>
          <button className="w-full py-2 bg-white border border-gray-200 rounded-lg text-xs font-medium hover:border-black transition-colors">
            Upgrade Studio
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
