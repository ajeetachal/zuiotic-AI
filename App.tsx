
import React, { useState, useCallback } from 'react';
import { StudioMode, StudioAsset, StudioState } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StudioCanvas from './components/StudioCanvas';
import ControlPanel from './components/ControlPanel';
import HistoryBar from './components/HistoryBar';
import { generateStudioImage } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<StudioState>({
    mode: 'try-on',
    garmentImage: null,
    modelImage: null,
    instruction: '',
    aspectRatio: '3:4',
    isLoading: false,
    history: [],
  });

  const [outputImage, setOutputImage] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if ((state.mode === 'try-on' && (!state.garmentImage || !state.modelImage)) || 
        (state.mode === 'color-swap' && !state.modelImage)) {
      alert('Please upload the required images first.');
      return;
    }

    setState(prev => ({ ...prev, isLoading: true }));
    try {
      const result = await generateStudioImage(state);
      if (result) {
        setOutputImage(result);
        const newAsset: StudioAsset = {
          id: Date.now().toString(),
          url: result,
          type: 'output',
          label: `${state.mode} - ${new Date().toLocaleTimeString()}`
        };
        setState(prev => ({
          ...prev,
          history: [newAsset, ...prev.history],
          isLoading: false
        }));
      }
    } catch (error) {
      console.error('Generation failed:', error);
      setState(prev => ({ ...prev, isLoading: false }));
      alert('Generation failed. Please try again.');
    }
  }, [state]);

  const updateState = (updates: Partial<StudioState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  return (
    <div className="flex h-screen bg-[#fafafa] overflow-hidden">
      <Sidebar 
        currentMode={state.mode} 
        onModeChange={(mode) => updateState({ mode })} 
      />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <Header />
        
        <div className="flex-1 flex overflow-hidden">
          {/* Main Workspace */}
          <div className="flex-1 p-6 lg:p-10 flex flex-col gap-6 overflow-y-auto">
            <StudioCanvas 
              outputImage={outputImage}
              isLoading={state.isLoading}
              garmentImage={state.garmentImage}
              modelImage={state.modelImage}
              mode={state.mode}
            />
            
            <HistoryBar 
              assets={state.history} 
              onSelectAsset={(url) => setOutputImage(url)} 
            />
          </div>

          {/* Right Panel - Controls */}
          <div className="w-80 lg:w-96 border-l border-gray-100 bg-white p-6 shadow-sm overflow-y-auto">
            <ControlPanel 
              state={state}
              onUpdate={updateState}
              onGenerate={handleGenerate}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
