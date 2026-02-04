
import React, { useState } from 'react';

const Tutorial: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const steps = [
    {
      title: "Welcome to SketchPro AI",
      description: "Turn your roughest ideas into professional masterpieces using state-of-the-art AI.",
      icon: "✨"
    },
    {
      title: "The Canvas",
      description: "Draw your sketch on the main canvas. Use the sidebar to change brush size and color for better precision.",
      icon: "🎨"
    },
    {
      title: "Upload Feature",
      description: "Don't want to draw? Upload an existing image or paper sketch and we'll process it the same way.",
      icon: "📤"
    },
    {
      title: "Transformation",
      description: "Hit 'Transform' to let Gemini reimagine your lines into a professional architectural or artistic drawing.",
      icon: "🤖"
    }
  ];

  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl transition-all scale-100">
        <div className="p-8 text-center">
          <div className="text-6xl mb-6">{steps[currentStep].icon}</div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">{steps[currentStep].title}</h3>
          <p className="text-slate-500 mb-8">{steps[currentStep].description}</p>
          
          <div className="flex gap-2 justify-center mb-8">
            {steps.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${i === currentStep ? 'w-8 bg-indigo-600' : 'w-2 bg-slate-200'}`} />
            ))}
          </div>

          <div className="flex gap-4">
            {currentStep > 0 && (
              <button 
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="flex-1 py-3 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-2xl transition-colors"
              >
                Back
              </button>
            )}
            <button 
              onClick={() => {
                if (currentStep < steps.length - 1) {
                  setCurrentStep(prev => prev + 1);
                } else {
                  onClose();
                }
              }}
              className="flex-1 py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-200 transition-colors"
            >
              {currentStep === steps.length - 1 ? "Get Started" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;
