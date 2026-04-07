import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import './ui.css';

const Tag = ({ variant = 'outline', onDelete, children, className = '' }) => {
  return (
    <span className={`ui-tag ui-tag-${variant} ${className}`.trim()}>
      <span>{children}</span>
      {onDelete && (
        <button type="button" className="ui-tag-delete" onClick={onDelete}>
          <FontAwesomeIcon icon={faTimes} />
        </button>
      )}
    </span>
  );
};

export default Tag;
