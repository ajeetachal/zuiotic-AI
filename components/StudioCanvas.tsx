
import React from 'react';
import { Loader2, Maximize2, Download, Share2, ZoomIn } from 'lucide-react';

interface StudioCanvasProps {
  outputImage: string | null;
  isLoading: boolean;
  garmentImage: string | null;
  modelImage: string | null;
  mode: string;
}

const StudioCanvas: React.FC<StudioCanvasProps> = ({ 
  outputImage, 
  isLoading, 
  garmentImage, 
  modelImage,
  mode 
}) => {
  return (
    <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>

      {isLoading ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-white/80 backdrop-blur-sm">
          <Loader2 className="animate-spin text-black mb-4" size={40} />
          <p className="text-sm font-medium text-gray-500">Fabricating digital realism...</p>
          <p className="text-[10px] text-gray-400 mt-1">Applying lighting & draping physics</p>
        </div>
      ) : outputImage ? (
        <div className="relative w-full h-full flex items-center justify-center p-4">
          <img 
            src={outputImage} 
            alt="Studio Output" 
            className="max-h-full w-auto object-contain shadow-2xl rounded-lg animate-in fade-in zoom-in duration-500"
          />
          
          <div className="absolute top-6 right-6 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="p-3 bg-white/90 backdrop-blur rounded-full shadow-lg hover:bg-black hover:text-white transition-all">
              <Download size={20} />
            </button>
            <button className="p-3 bg-white/90 backdrop-blur rounded-full shadow-lg hover:bg-black hover:text-white transition-all">
              <Maximize2 size={20} />
            </button>
            <button className="p-3 bg-white/90 backdrop-blur rounded-full shadow-lg hover:bg-black hover:text-white transition-all">
              <Share2 size={20} />
            </button>
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10">
          <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mb-6 text-gray-300">
            <ZoomIn size={40} />
          </div>
          <h2 className="font-serif text-2xl mb-2 italic">Ready for the Shoot?</h2>
          <p className="text-sm text-gray-400 max-w-md">
            Upload your garment and model reference on the right panel to begin creating high-fidelity studio assets.
          </p>
          
          <div className="mt-10 grid grid-cols-2 gap-4 max-w-lg w-full">
            <div className={`p-4 rounded-xl border-2 border-dashed ${garmentImage ? 'border-green-200 bg-green-50' : 'border-gray-100 bg-gray-50/50'}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Garment</p>
              {garmentImage ? (
                <img src={garmentImage} className="w-full h-24 object-cover rounded-md" alt="Ref" />
              ) : (
                <div className="h-24 flex items-center justify-center text-xs text-gray-300 italic">No asset uploaded</div>
              )}
            </div>
            <div className={`p-4 rounded-xl border-2 border-dashed ${modelImage ? 'border-green-200 bg-green-50' : 'border-gray-100 bg-gray-50/50'}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Model/Scene</p>
              {modelImage ? (
                <img src={modelImage} className="w-full h-24 object-cover rounded-md" alt="Ref" />
              ) : (
                <div className="h-24 flex items-center justify-center text-xs text-gray-300 italic">No asset uploaded</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Control Overlay */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 bg-black/90 backdrop-blur-md text-white rounded-full flex items-center gap-8 shadow-2xl">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">Studio Engine Active</span>
        </div>
        <div className="h-4 w-px bg-white/20"></div>
        <span className="text-xs font-medium text-white/70">Mode: <span className="text-white capitalize">{mode.replace('-', ' ')}</span></span>
      </div>
    </div>
  );
};

export default StudioCanvas;
