
import React from 'react';
import { StudioState } from '../types';
import { Upload, Sparkles, Wand2, Info } from 'lucide-react';

interface ControlPanelProps {
  state: StudioState;
  onUpdate: (updates: Partial<StudioState>) => void;
  onGenerate: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ state, onUpdate, onGenerate }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'garment' | 'model') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'garment') onUpdate({ garmentImage: reader.result as string });
        else onUpdate({ modelImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right duration-500">
      <div>
        <h3 className="font-serif text-lg font-bold mb-1">Studio Configuration</h3>
        <p className="text-xs text-gray-400">Control the AI engine with precision.</p>
      </div>

      <div className="space-y-6">
        {/* Step 1: Assets */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">01. Assets</p>
            <button className="text-gray-300 hover:text-black"><Info size={14} /></button>
          </div>

          <div className="space-y-3">
            {/* Garment Upload */}
            {(state.mode === 'try-on') && (
              <label className="block">
                <span className="text-xs font-medium text-gray-700 mb-2 block">Garment Image</span>
                <div className={`relative h-24 border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all ${state.garmentImage ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-400'}`}>
                  {state.garmentImage ? (
                    <img src={state.garmentImage} className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-40" alt="Garment" />
                  ) : (
                    <Upload className="text-gray-300 mb-1" size={18} />
                  )}
                  <span className="text-[10px] text-gray-500 relative z-10">{state.garmentImage ? 'Change Garment' : 'Drop Shirt/Top/Bottom'}</span>
                  <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'garment')} />
                </div>
              </label>
            )}

            {/* Model/Target Upload */}
            <label className="block">
              <span className="text-xs font-medium text-gray-700 mb-2 block">
                {state.mode === 'try-on' ? 'Target Model/Pose' : 'Target Image'}
              </span>
              <div className={`relative h-24 border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all ${state.modelImage ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-400'}`}>
                {state.modelImage ? (
                  <img src={state.modelImage} className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-40" alt="Model" />
                ) : (
                  <Upload className="text-gray-300 mb-1" size={18} />
                )}
                <span className="text-[10px] text-gray-500 relative z-10">{state.modelImage ? 'Change Reference' : 'Drop Model/Scene'}</span>
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'model')} />
              </div>
            </label>
          </div>
        </section>

        {/* Step 2: Instructions */}
        <section className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400">02. Creative Direction</p>
          <div className="space-y-3">
            <textarea
              value={state.instruction}
              onChange={(e) => onUpdate({ instruction: e.target.value })}
              placeholder="Example: Add realistic silk texture with soft evening lighting..."
              className="w-full h-32 text-sm bg-gray-50 border border-transparent focus:bg-white focus:border-gray-200 rounded-xl p-4 outline-none resize-none transition-all placeholder:text-gray-300"
            />
          </div>
        </section>

        {/* Step 3: Studio Settings */}
        <section className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400">03. Studio Setup</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-[10px] font-bold text-gray-400 block mb-2">Aspect Ratio</span>
              <select 
                value={state.aspectRatio}
                onChange={(e) => onUpdate({ aspectRatio: e.target.value as any })}
                className="w-full bg-gray-50 border border-gray-100 rounded-lg py-2 px-3 text-xs outline-none"
              >
                <option value="1:1">1:1 Square</option>
                <option value="3:4">3:4 Portrait</option>
                <option value="9:16">9:16 Story</option>
                <option value="16:9">16:9 Cinematic</option>
              </select>
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 block mb-2">Fabric Detail</span>
              <select className="w-full bg-gray-50 border border-gray-100 rounded-lg py-2 px-3 text-xs outline-none">
                <option>Ultra-Real (Default)</option>
                <option>Soft Focus</option>
                <option>High Contrast</option>
              </select>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="pt-6 space-y-3">
          <button 
            onClick={onGenerate}
            disabled={state.isLoading}
            className="w-full py-4 bg-black text-white rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-zinc-800 transition-all disabled:opacity-50 group overflow-hidden relative shadow-xl shadow-black/10"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            {state.isLoading ? (
              <span className="flex items-center gap-2">
                <Wand2 className="animate-pulse" size={18} />
                Generating Studio Asset...
              </span>
            ) : (
              <>
                <Sparkles size={18} />
                Run Studio Engine
              </>
            )}
          </button>
          
          <p className="text-[10px] text-center text-gray-400 italic">
            ZUIOTIC Proprietary Nano-Level Cloth Intelligence V3.2
          </p>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
