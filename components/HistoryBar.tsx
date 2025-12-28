
import React from 'react';
import { StudioAsset } from '../types';
import { Clock } from 'lucide-react';

interface HistoryBarProps {
  assets: StudioAsset[];
  onSelectAsset: (url: string) => void;
}

const HistoryBar: React.FC<HistoryBarProps> = ({ assets, onSelectAsset }) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-gray-400" />
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Recent Sessions</h4>
        </div>
        <button className="text-[10px] text-gray-400 hover:text-black font-semibold">Clear Archive</button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {assets.length === 0 ? (
          <div className="flex-1 py-4 text-center text-xs text-gray-300 italic">
            No session history yet.
          </div>
        ) : (
          assets.map((asset) => (
            <button 
              key={asset.id} 
              onClick={() => onSelectAsset(asset.url)}
              className="flex-shrink-0 group relative"
            >
              <div className="w-20 h-28 rounded-lg overflow-hidden border border-gray-100 shadow-sm transition-all group-hover:scale-105 group-hover:shadow-md">
                <img src={asset.url} alt={asset.label} className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 rounded-lg flex items-center justify-center transition-opacity">
                <span className="text-[8px] text-white font-bold uppercase">View</span>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryBar;
