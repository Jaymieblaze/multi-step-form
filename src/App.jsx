import { useState } from 'react';
import { initialData } from './data/initialData';
import Step1 from './components/Step1';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({}); // New state to track errors

  const updateFields = (fields) => {
    setFormData(prev => ({ ...prev, ...fields }));
    // Clear the specific error when the user starts typing
    const fieldName = Object.keys(fields)[0];
    if (errors[fieldName]) {
      setErrors(prev => ({ ...prev, [fieldName]: '' }));
    }
  };

  // The Validation Logic
  const handleNext = () => {
    if (currentStep === 1) {
      const newErrors = {};
      
      // Check if empty
      if (!formData.name.trim()) newErrors.name = 'This field is required';
      if (!formData.email.trim()) newErrors.email = 'This field is required';
      if (!formData.phone.trim()) newErrors.phone = 'This field is required';
      
      // Regex check for basic email format
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Valid email required';
      }

      // If we have errors, save them and STOP the function
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return; 
      }
    }

    // If no errors, proceed to next step
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden min-h-[600px] p-4 gap-4">
        
        {/* Sidebar */}
        <div className="bg-blue-600 md:w-[274px] p-8 rounded-lg flex flex-row md:flex-col gap-8 justify-center md:justify-start bg-[url('https://raw.githubusercontent.com/Frontend-Mentor-Challenges/multi-step-form/main/assets/images/bg-sidebar-desktop.svg')] bg-cover bg-bottom">
          <StepIndicator number={1} title="YOUR INFO" active={currentStep === 1} />
          <StepIndicator number={2} title="SELECT PLAN" active={currentStep === 2} />
          <StepIndicator number={3} title="ADD-ONS" active={currentStep === 3} />
          <StepIndicator number={4} title="SUMMARY" active={currentStep === 4} />
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 md:px-16 md:py-8 flex flex-col justify-between relative">
          
          {/* Dynamic Component Rendering */}
          <div className="mt-4 md:mt-8">
            {currentStep === 1 && (
              <Step1 
                formData={formData} 
                updateFields={updateFields} 
                errors={errors} 
              />
            )}
            {currentStep > 1 && (
              <h2 className="text-3xl font-bold text-blue-900">Step {currentStep} Content (Coming Soon)</h2>
            )}
          </div>

          {/* Navigation Footer */}
          <div className="flex justify-between items-center mt-auto pt-8">
             <button 
               onClick={handleBack}
               className={`font-medium text-gray-400 hover:text-blue-900 transition-colors ${currentStep === 1 ? 'invisible' : ''}`}
             >
               Go Back
             </button>

             <button 
               onClick={handleNext}
               className="bg-blue-900 text-white px-6 py-3 rounded-md hover:bg-blue-800 transition-colors font-medium"
             >
               Next Step
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepIndicator({ number, title, active }) {
  return (
    <div className="flex items-center gap-4 uppercase tracking-wider">
      <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold transition-all duration-300 ${active ? 'bg-blue-100 text-blue-900 border-blue-100' : 'text-white border-white'}`}>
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