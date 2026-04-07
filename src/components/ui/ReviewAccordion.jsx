import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp } from '@fortawesome/free-solid-svg-icons';
import './ui.css';

const ReviewAccordion = ({ title, onEdit, children }) => {
  return (
    <div className="ui-review-accordion">
      <div className="ui-accordion-header">
        <div className="ui-accordion-title">
          <FontAwesomeIcon icon={faChevronUp} className="ui-accordion-icon" />
          <span>{title}</span>
        </div>
        <button type="button" className="ui-accordion-edit" onClick={onEdit}>
          Edit
        </button>
      </div>
      <div className="ui-accordion-body">{children}</div>
    </div>
  );
};

export default ReviewAccordion;
