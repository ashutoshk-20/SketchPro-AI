
import React, { useState, useEffect } from 'react';
import { AppView, BrushSettings, SketchHistoryItem } from './types';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import Gallery from './components/Gallery';
import TestEnvironment from './components/TestEnvironment';
import Tutorial from './components/Tutorial';
import { GeminiService } from './services/geminiService';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>(AppView.EDITOR);
  const [brush, setBrush] = useState<BrushSettings>({ color: '#000000', size: 5 });
  const [history, setHistory] = useState<SketchHistoryItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [stylePrompt, setStylePrompt] = useState('Graphite pencil drawing');

  useEffect(() => {
    const saved = localStorage.getItem('sketch_pro_history');
    if (saved) setHistory(JSON.parse(saved));
    
    const hasSeenTutorial = localStorage.getItem('has_seen_tutorial');
    if (!hasSeenTutorial) {
      setShowTutorial(true);
      localStorage.setItem('has_seen_tutorial', 'true');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('sketch_pro_history', JSON.stringify(history));
  }, [history]);

  const handleTransform = async (dataUrl: string) => {
    setIsProcessing(true);
    try {
      const gemini = GeminiService.getInstance();
      const result = await gemini.transformSketch(dataUrl, stylePrompt);
      
      const newItem: SketchHistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        original: dataUrl,
        generated: result,
        timestamp: Date.now(),
      };
      
      setHistory(prev => [newItem, ...prev]);
      setActiveView(AppView.GALLERY);
    } catch (error: any) {
      alert("Transformation failed: " + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        handleTransform(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {showTutorial && <Tutorial onClose={() => setShowTutorial(false)} />}
      
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        brush={brush} 
        setBrush={setBrush} 
      />

      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              {activeView === AppView.EDITOR && 'Creative Studio'}
              {activeView === AppView.GALLERY && 'My Gallery'}
              {activeView === AppView.TESTING && 'System Lab'}
            </h2>
            <p className="text-slate-500">
              {activeView === AppView.EDITOR && 'Sketch your vision and let AI perfect it.'}
              {activeView === AppView.GALLERY && 'Review your high-quality transformations.'}
              {activeView === AppView.TESTING && 'Developer tools for stability checks.'}
            </p>
          </div>

          <div className="flex gap-4">
             {activeView === AppView.EDITOR && (
               <>
                 <select 
                  value={stylePrompt}
                  onChange={(e) => setStylePrompt(e.target.value)}
                  className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
                 >
                   <option>Graphite pencil drawing</option>
                   <option>Architectural blueprint sketch</option>
                   <option>Charcoal portrait style</option>
                   <option>Clean minimalist line art</option>
                   <option>Pen and ink illustration</option>
                 </select>
                 <label className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 px-6 py-2 rounded-xl text-sm font-semibold cursor-pointer flex items-center gap-2 transition-all">
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                   Upload Image
                   <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                 </label>
               </>
             )}
          </div>
        </header>

        {isProcessing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm">
            <div className="flex flex-col items-center animate-bounce">
              <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-indigo-600 font-bold text-lg">SketchPro AI is thinking...</p>
              <p className="text-slate-500 text-sm">Perfecting your lines and shading</p>
            </div>
          </div>
        )}

        <div className="relative">
          {activeView === AppView.EDITOR && (
            <Canvas brush={brush} onExport={handleTransform} />
          )}

          {activeView === AppView.GALLERY && (
            <Gallery items={history} />
          )}

          {activeView === AppView.TESTING && (
            <TestEnvironment />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
