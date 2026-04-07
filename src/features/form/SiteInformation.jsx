import React, { useState } from 'react';
import { useFormContext } from '../../context/FormContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudUploadAlt, faFileCsv, faTimes } from '@fortawesome/free-solid-svg-icons';
import { Tag } from '../../components/ui';
import './SiteInformation.css';

const SiteInformation = ({ id }) => {
  const { formData, handleUpdate, setCurrentStep } = useFormContext();
  
  // Local state for the conditional flow
  const [locationType, setLocationType] = useState(formData.locationType || null);
  const [uploadedFiles, setUploadedFiles] = useState(formData.uploadedFiles || []);

  const onSubmit = (e) => {
    e.preventDefault();
    handleUpdate({ locationType, uploadedFiles });
    setCurrentStep(5); // Services & Certifications
  };

  return (
    <div className="step-container">
      <form id={id} onSubmit={onSubmit} className="step-content">
        <h3 className="site-info-title">Do you have multiple sites or locations?</h3>
        
        <div className="location-selector-row">
          <div 
            className={`location-card ${locationType === 'single' ? 'selected' : ''}`}
            onClick={() => setLocationType('single')}
          >
            <span className="card-heading">Single Location</span>
            <span className="card-subtext">We operate from one facility only</span>
          </div>

          <div 
            className={`location-card ${locationType === 'multiple' ? 'selected' : ''}`}
            onClick={() => setLocationType('multiple')}
          >
            <span className="card-heading">Multiple Locations</span>
            <span className="card-subtext">We have multiple facilities or practice locations</span>
          </div>
        </div>

        {/* Multiple Locations */}
        {locationType === 'multiple' && (
          <div className="upload-flow-section">
            <h3 className="site-info-title secondary">How would you like to add your site information?</h3>
            
            <div className="upload-option-card selected">
              <span className="card-heading">Upload CSV / Excel</span>
              <span className="card-subtext">Upload a spreadsheet with all site information</span>
              <Tag variant="outline">CSV / Excel</Tag>
            </div>

            <div className="dropzone-area">
              <div className="dropzone-content">
                <FontAwesomeIcon icon={faCloudUploadAlt} className="upload-cloud-icon" />
                <h4>Upload Site Information</h4>
                <p>Drag and drop your CSV or Excel file here, or click to select</p>
                <button type="button" className="btn-select-file">Select file</button>
                <a href="#" className="template-link">Download CSV Template</a>
              </div>
            </div>

            <div className="uploaded-list-section">
              <p className="upload-label">Uploaded</p>
              
              <div className="file-row">
                <div className="file-info">
                  <FontAwesomeIcon icon={faFileCsv} className="file-icon" />
                  <span className="file-name">File.csv</span>
                  <button type="button" className="btn-preview">Preview</button>
                </div>
                <span className="file-size">5.7MB</span>
              </div>

              <div className="file-row uploading">
                <div className="file-info">
                  <FontAwesomeIcon icon={faFileCsv} className="file-icon" />
                  <span className="file-name">File.csv</span>
                </div>
                <div className="progress-container-inline">
                  <div className="progress-bar-inline" style={{ width: '70%' }}></div>
                </div>
                <span className="file-size">5.7MB</span>
                <FontAwesomeIcon icon={faTimes} className="cancel-upload" />
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default SiteInformation;