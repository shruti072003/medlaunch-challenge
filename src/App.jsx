import React from 'react';
import { FormProvider, useFormContext } from './context/FormContext';
import Header from './components/Header';
import ProgressIndicator from './components/ProgressIndicator';
import Organization from './features/form/Organization';
import FacilityDetails from './features/form/FacilityDetails';
import LeadershipContacts from './features/form/LeadershipContacts';
import SiteInformation from './features/form/SiteInformation';
import ServicesCertifications from './features/form/ServicesCertifications';
import ReviewSubmit from './features/form/ReviewSubmit';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import './App.css';
import './components/ui/ui.css';

const FormContent = () => {
  const { currentStep, setCurrentStep } = useFormContext();

  const handleContinue = () => {
    const formElement = document.getElementById('step-form');
    if (formElement) {
      formElement.requestSubmit(); 
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="app-viewport">
      <Header />
      
      <main className="main-content">
        <div className="page-header-section">
          <ProgressIndicator />
        </div>

        <div className="form-card">
          {currentStep === 1 && <Organization id="step-form" />}
          {currentStep === 2 && <FacilityDetails id="step-form" />}
          {currentStep === 3 && <LeadershipContacts id="step-form" />}
          {currentStep === 4 && <SiteInformation id="step-form" />}
          {currentStep === 5 && <ServicesCertifications id="step-form" />}
          {currentStep === 6 && <ReviewSubmit id="step-form" />}
        </div>

        {/* NAVIGATION FOOTER: Aligned with the form card */}
        <div className="navigation-footer">
          <div className="footer-inner">
            <div className="footer-left">
              {currentStep === 1 ? (
                <button className="btn-exit" type="button">Exit</button>
              ) : (
                <button className="btn-previous" type="button" onClick={handleBack}>
                  Previous
                </button>
              )}
            </div>

            <div className="footer-right">
              {currentStep < 6 && (
                <button className="btn-save" type="button">
                  Save
                </button>
              )}

              <button 
                className="btn-continue" 
                type="button" 
                onClick={handleContinue}
              >
                {currentStep === 6 ? 'Submit Application' : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* SUPPORT CHAT: Fixed to the viewport, independent of form margins */}
      <button className="support-chat-floating" type="button">
        <FontAwesomeIcon icon={faUser} /> Support Chat
      </button>
    </div>
  );
};

function App() {
  return (
    <FormProvider>
      <FormContent />
    </FormProvider>
  );
}

export default App;