import { useState } from 'react';
import { initialData } from './data/initialData';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialData);

  // Helper to update fields
  const updateFields = (fields) => {
    setFormData(prev => ({ ...prev, ...fields }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 font-sans">
      {/* Main Card */}
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden min-h-[600px]">
        
        {/* Sidebar (Progress) */}
        <div className="bg-blue-600 md:w-[274px] p-8 md:m-4 md:rounded-lg flex flex-row md:flex-col gap-8 justify-center md:justify-start bg-[url('https://raw.githubusercontent.com/Frontend-Mentor-Challenges/multi-step-form/main/assets/images/bg-sidebar-desktop.svg')] bg-cover bg-no-repeat">
          {/* Step 1 Indicator */}
          <StepIndicator number={1} title="YOUR INFO" active={currentStep === 1} />
          <StepIndicator number={2} title="SELECT PLAN" active={currentStep === 2} />
          <StepIndicator number={3} title="ADD-ONS" active={currentStep === 3} />
          <StepIndicator number={4} title="SUMMARY" active={currentStep === 4} />
        </div>

        {/* Form Content Area */}
        <div className="flex-1 p-6 md:p-10 flex flex-col justify-between">
          <div className="mt-8">
             {/* We will render steps here dynamically */}
             <h1 className="text-3xl font-bold text-blue-900">Step {currentStep}</h1>
             <p className="text-gray-400 mt-2">Form content goes here...</p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-auto">
             {/* Back Button (Hidden on Step 1) */}
             <button 
               onClick={() => setCurrentStep(prev => prev - 1)}
               className={`font-medium text-gray-400 hover:text-blue-900 transition-colors ${currentStep === 1 ? 'invisible' : ''}`}
             >
               Go Back
             </button>

             {/* Next Button */}
             <button 
               onClick={() => setCurrentStep(prev => prev + 1)}
               className="bg-blue-900 text-white px-6 py-3 rounded-md hover:bg-blue-800 transition-opacity"
             >
               Next Step
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Small Component for the Sidebar items
function StepIndicator({ number, title, active }) {
  return (
    <div className="flex items-center gap-4 uppercase tracking-wider">
      <div className={`
        w-8 h-8 rounded-full border border-white flex items-center justify-center font-bold transition-all duration-300
        ${active ? 'bg-blue-200 text-blue-900 border-blue-200' : 'text-white'}
      `}>
        {number}
      </div>
      <div className="hidden md:block">
        <p className="text-xs text-blue-200">Step {number}</p>
        <p className="text-sm font-bold text-white leading-tight">{title}</p>
      </div>
    </div>
  );
}

export default App;