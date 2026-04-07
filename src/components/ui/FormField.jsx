import React from 'react';
import './ui.css';

const FormField = ({ label, required, error, children, className = '' }) => {
  return (
    <div className={`ui-form-field ${error ? 'has-error' : ''} ${className}`.trim()}>
      <label className="ui-field-label">
        {label}
        {required && <span className="ui-required-star">*</span>}
      </label>
      <div className="ui-field-control">
        {children}
      </div>
      {error && <span className="ui-error-message">{error.message || error}</span>}
    </div>
  );
};

export default FormField;
