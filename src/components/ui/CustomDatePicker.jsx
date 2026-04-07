import React, { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
import './ui.css';

const CustomDatePicker = ({ value, onChange, placeholder = 'mm/dd/yyyy', disabled = false, className = '' }) => {
  const inputRef = useRef(null);
  const displayValue = value ? new Date(`${value}T00:00:00`).toLocaleDateString() : placeholder;

  const handlePickerClick = () => {
    if (!inputRef.current || disabled) return;
    if (typeof inputRef.current.showPicker === 'function') {
      inputRef.current.showPicker();
    }
    inputRef.current.focus();
  };

  return (
    <div className={`ui-date-picker ${className}`.trim()} onClick={handlePickerClick}>
      <input
        ref={inputRef}
        type="date"
        className="ui-hidden-date-picker"
        value={value || ''}
        onChange={onChange}
        disabled={disabled}
      />
      <span className={`ui-date-display ${value ? 'has-value' : 'placeholder'}`}>
        {displayValue}
      </span>
      <FontAwesomeIcon icon={faCalendarAlt} className="ui-date-icon" />
    </div>
  );
};

export default CustomDatePicker;
