import React from 'react';
import { useFormContext, steps } from '../context/FormContext';
import './ProgressIndicator.css';

const ProgressIndicator = () => {
  const { currentStep } = useFormContext();
  
  const currentTitle = steps[currentStep - 1];

  return (
    <div className="progress-container">
      <div className="progress-header-row">
        <h1 className="page-title">{currentTitle}</h1>
        <div className="step-label">Step {currentStep} of {steps.length}</div>
      </div>
      
      <div className="progress-bar">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          let fillWidth = "0%";
          
          if (stepNumber < currentStep) {
            fillWidth = "100%"; 
          } else if (stepNumber === currentStep) {
            fillWidth = "75%";  
          }

          return (
            <div key={index} className="progress-segment-track">
              <div 
                className="progress-segment-fill" 
                style={{ width: fillWidth }} 
              />
              <span className={`segment-text ${stepNumber === currentStep ? 'active-text' : ''}`}>
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressIndicator;