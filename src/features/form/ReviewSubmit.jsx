import React, { useState } from 'react';
import { useFormContext } from '../../context/FormContext';
import { ReviewAccordion, Tag } from '../../components/ui';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import './ReviewSubmit.css';

const ReviewSubmit = ({ id }) => {
  const { formData, setCurrentStep } = useFormContext();
  const [certified, setCertified] = useState(false);

  const editStep = (stepNumber) => setCurrentStep(stepNumber);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!certified) return alert('Please certify the information is accurate.');
    console.log('Final Submission Payload:', formData);
    alert('Application Submitted Successfully!');
  };

  return (
    <div className="step-container">
      <form id={id} onSubmit={onSubmit} className="step-content">
        <h3 className="hospital-info-header">Hospital Information</h3>

        <ReviewAccordion title="Basic Information" onEdit={() => editStep(1)}>
          <div className="ui-review-row">
            <span className="ui-review-label">Legal Entity Name</span>
            <span className="ui-review-value">{formData.legalName || 'N/A'}</span>
          </div>
          <div className="ui-review-row">
            <span className="ui-review-label">d/b/a Name</span>
            <span className="ui-review-value">{formData.dbaName || 'N/A'}</span>
          </div>
          <div className="ui-review-row">
            <span className="ui-review-label">Primary Contact</span>
            <div className="nested-review-card">
              <strong className="contact-name-bold">{formData.firstName} {formData.lastName}</strong>
              <p className="contact-detail-line">{formData.title || 'Chief Executive Officer'}</p>
              <p className="contact-detail-line">Work: {formData.workPhone} | Cell: {formData.cellPhone || 'N/A'}</p>
              <p className="contact-detail-line">
                Email: {formData.email}
                <span className="verified-status-tag">
                  <FontAwesomeIcon icon={faCheckCircle} /> Verified
                </span>
              </p>
              <p className="contact-detail-line">
                Address: {formData.billingStreet}, {formData.billingCity}, {formData.billingState} {formData.billingZip}
              </p>
            </div>
          </div>
        </ReviewAccordion>

        <ReviewAccordion title="Facility Details" onEdit={() => editStep(2)}>
          <div className="ui-review-row no-border">
            <span className="ui-review-label">Facility Type</span>
            <span className="ui-review-value">{formData.facilityType || 'N/A'}</span>
          </div>
        </ReviewAccordion>

        <ReviewAccordion title="Leadership Contacts" onEdit={() => editStep(3)}>
          <div className="ui-review-row">
            <span className="ui-review-label">CEO</span>
            <div className="nested-review-card">
              <strong className="contact-name-bold">{formData.ceoFirstName} {formData.ceoLastName}</strong>
              <p className="contact-detail-line">Phone: {formData.ceoPhone}</p>
              <p className="contact-detail-line">Email: {formData.ceoEmail}</p>
            </div>
          </div>
          <div className="ui-review-row no-border">
            <span className="ui-review-label">Invoicing Contact</span>
            <div className="nested-review-card">
              <strong className="contact-name-bold">{formData.invoicingFirstName} {formData.invoicingLastName}</strong>
              <p className="contact-detail-line">Title: {formData.title}</p>
              <p className="contact-detail-line">Phone: {formData.invoicingPhone}</p>
              <p className="contact-detail-line">Email: {formData.invoicingEmail}</p>
              <p className="contact-detail-line">Billing Address: {formData.billingStreet}, {formData.billingCity}, {formData.billingState} {formData.billingZip}</p>
            </div>
          </div>
        </ReviewAccordion>

        <ReviewAccordion title="Site Information" onEdit={() => editStep(4)}>
          <div className="ui-review-row">
            <span className="ui-review-label">Site Configuration</span>
            <span className="ui-review-value">{formData.locationType === 'multiple' ? 'Multiple Locations (3 sites)' : 'Single Location'}</span>
          </div>
          <div className="ui-review-row no-border">
            <span className="ui-review-label">Input Method</span>
            <div className="location-cards-stack">
              <span className="review-value" style={{ marginBottom: '12px', display: 'block' }}>File Upload</span>
              <div className="nested-review-card site-card">
                <strong className="contact-name-bold">Practice Location 1</strong>
                <p className="contact-detail-line">456 Medical Plaza, Suite 100 Healthcare City, ST 12346</p>
                <p className="contact-detail-line">FTEs: 45 | Shifts: 2 | Miles to Main: 5</p>
                <p className="contact-detail-line">Days Open: M, T, W, TH, F</p>
              </div>
              <div className="nested-review-card site-card">
                <strong className="contact-name-bold">Practice Location 2</strong>
                <p className="contact-detail-line">789 Wellness Blvd, Suburb Town, ST 12347</p>
                <p className="contact-detail-line">FTEs: 30 | Shifts: 1 | Miles to Main: 12</p>
                <p className="contact-detail-line">Days Open: M, T, W, TH, F, SA</p>
              </div>
              <div className="nested-review-card site-card">
                <strong className="contact-name-bold">Practice Location 3</strong>
                <p className="contact-detail-line">321 Care Center Drive, Rural County, ST 12348</p>
                <p className="contact-detail-line">FTEs: 25 | Shifts: 1 | Miles to Main: 28</p>
                <p className="contact-detail-line">Days Open: M, W, F</p>
              </div>
            </div>
          </div>
        </ReviewAccordion>

        <ReviewAccordion title="Services & Certifications" onEdit={() => editStep(5)}>
          <div className="ui-review-row">
            <span className="ui-review-label">Services Provided</span>
            <div className="ui-review-tag-cloud">
              {formData.selectedServices?.length > 0 ? (
                formData.selectedServices.map((service, idx) => (
                  <Tag key={idx} variant="outline">{service}</Tag>
                ))
              ) : (
                <>
                  <Tag variant="outline">Emergency Department</Tag>
                  <Tag variant="outline">Cardiac Catheterization Lab</Tag>
                  <Tag variant="outline">Open Heart Surgery</Tag>
                  <Tag variant="outline">MRI</Tag>
                </>
              )}
            </div>
          </div>

          <div className="ui-review-row">
            <span className="ui-review-label">Standards to Apply</span>
            <div className="ui-review-tag-cloud">
              {formData.standards?.length > 0 ? (
                formData.standards.map((std, idx) => (
                  <Tag key={idx} variant="outline">{std}</Tag>
                ))
              ) : (
                <>
                  <Tag variant="outline">Inpatient Acute Care</Tag>
                  <Tag variant="outline">General Anesthetizing Location</Tag>
                </>
              )}
            </div>
          </div>

          <div className="ui-review-row">
            <span className="ui-review-label">Date of Application</span>
            <span className="ui-review-value">{formData.applicationDate || '05/25/2021'}</span>
          </div>

          <div className="ui-review-row">
            <span className="ui-review-label">Expiration Date of Current Stroke Certification</span>
            <span className="ui-review-value">{formData.strokeExpiration || '05/15/2025'}</span>
          </div>

          <div className="ui-review-row">
            <span className="ui-review-label">Dates of last twenty-five thrombolytic administrations</span>
            <div className="ui-blue-date-list">
              {formData.thrombolyticDates?.length > 0
                ? formData.thrombolyticDates.join(', ')
                : '05/16/2025, 05/16/2025, 05/16/2025, 05/16/2025, 05/16/2025'}
            </div>
          </div>

          <div className="ui-review-row no-border">
            <span className="ui-review-label">Dates of last fifteen thrombectomies</span>
            <div className="ui-blue-date-list">
              {formData.thrombectomyDates?.length > 0
                ? formData.thrombectomyDates.join(', ')
                : '05/16/2025, 05/16/2025, 05/16/2025, 05/16/2025'}
            </div>
          </div>
        </ReviewAccordion>

        <div className="ready-to-submit-card">
          <h4>Ready to Submit?</h4>
          <div className="certify-wrapper">
            <input type="checkbox" id="certify-check" checked={certified} onChange={() => setCertified(!certified)} />
            <label htmlFor="certify-check">I certify that all information provided is accurate and complete to the best of my knowledge</label>
          </div>
          <p className="legal-disclaimer">By submitting this form, you agree to our terms and conditions. DNV will review your application and contact you within 2-3 business days.</p>
          <div className="footer-action-row">
            <button type="button" className="btn-secondary-dnv">Download as PDF</button>
            <button type="button" className="btn-secondary-dnv">Export to CSV</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ReviewSubmit;
