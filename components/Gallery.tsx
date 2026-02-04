
import React from 'react';
import { SketchHistoryItem } from '../types';

interface GalleryProps {
  items: SketchHistoryItem[];
}

const Gallery: React.FC<GalleryProps> = ({ items }) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="text-xl font-medium">Your gallery is empty</p>
        <p className="text-sm">Start sketching to see your creations here.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-8">
      {items.map((item) => (
        <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group hover:shadow-xl transition-all">
          <div className="relative aspect-square">
            <img 
              src={item.generated} 
              alt="Generated Sketch" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                onClick={() => window.open(item.generated)}
                className="bg-white text-slate-900 px-4 py-2 rounded-full font-medium text-sm"
              >
                View Full Scale
              </button>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between">
             <div className="flex items-center gap-2">
               <img src={item.original} className="w-10 h-10 rounded-md border border-slate-100 object-cover" />
               <span className="text-xs text-slate-400">Original</span>
             </div>
             <span className="text-xs text-slate-400">
               {new Date(item.timestamp).toLocaleDateString()}
             </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Gallery;
