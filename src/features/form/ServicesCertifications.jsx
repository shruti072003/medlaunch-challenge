import React, { useState } from 'react';
import { useFormContext } from '../../context/FormContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { FormField, CustomDatePicker, Tag } from '../../components/ui';
import './ServicesCertifications.css';

const serviceCategories = [
  {
    title: "Emergency & Critical Care",
    services: ["Emergency Department", "Neonatal Intensive Care Services", "Pediatric Intensive Care Services"]
  },
  {
    title: "Cardiac Services",
    services: ["Cardiac Catheterization Laboratory", "Open Heart"]
  },
  {
    title: "Diagnostic Services",
    services: ["Magnetic Resonance Imaging (MRI)", "Diagnostic Radioisotope Facility", "Lithotripsy"]
  }
];

const ServicesCertifications = ({ id }) => {
  const { formData, handleUpdate, setCurrentStep } = useFormContext();
  
  const [selectedServices, setSelectedServices] = useState(formData.selectedServices || []);
  const [strokeExp, setStrokeExp] = useState(formData.strokeExpiration || "");
  const [appDate, setAppDate] = useState(formData.applicationDate || "");
  const [thrombolyticDates, setThrombolyticDates] = useState(formData.thrombolyticDates || []);
  const [thrombectomyDates, setThrombectomyDates] = useState(formData.thrombectomyDates || []);
  
  const toggleService = (service) => {
    setSelectedServices(prev => 
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  const handleAddDate = (e, category) => {
    const date = e.target.value;
    if (!date) return;
    
    const [y, m, d] = date.split('-');
    const formatted = `${m}/${d}/${y}`;
    
    if (category === 'thrombolytic') {
      setThrombolyticDates([...thrombolyticDates, formatted]);
    } else {
      setThrombectomyDates([...thrombectomyDates, formatted]);
    }
    // Reset the input so the same date can be picked again
    e.target.value = '';
  };

  const removeDate = (dateToRemove, category) => {
    if (category === 'thrombolytic') {
      setThrombolyticDates(thrombolyticDates.filter(d => d !== dateToRemove));
    } else {
      setThrombectomyDates(thrombectomyDates.filter(d => d !== dateToRemove));
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleUpdate({ 
      selectedServices, 
      thrombolyticDates, 
      thrombectomyDates 
    });
    setCurrentStep(6);
  };

  return (
    <div className="step-container">
      <form id={id} onSubmit={onSubmit} className="step-content">
        
        <section className="form-card-inner">
          <h2 className="step-title">Service Offering</h2>
          <p className="step-subtitle">Primary Site Service offering</p>
          
          <div className="tabs-navigation">
            <div className="tab-item active">
              All Services
              <div className="tab-underline"></div>
            </div>
          </div>
          <div className="tab-border-bottom"></div>

          <div className="search-box">
            <input type="text" placeholder="Search services..." className="search-input" />
            <FontAwesomeIcon icon={faSearch} className="search-icon" />
          </div>

          <div className="services-grid">
            {serviceCategories.map((cat, i) => (
              <div key={i} className="service-category-box">
                <h4 className="category-title">{cat.title}</h4>
                {cat.services.map((service, j) => (
                  <label key={`${i}-${j}`} className="checkbox-item">
                    <input 
                      type="checkbox" 
                      checked={selectedServices.includes(service)}
                      onChange={() => toggleService(service)}
                    />
                    <span>{service}</span>
                  </label>
                ))}
              </div>
            ))}
          </div>
          <button type="button" className="btn-add-other">+ Add Other Service</button>
        </section>

        <section className="form-card-inner">
          <h3 className="section-title-bold">Standards to Apply</h3>
          
          <div className="custom-select-container">
            <select className="full-width-select">
              <option>Select Standard(s)</option>
            </select>
          </div>

          <div className="action-tag-container">
            <Tag variant="outline">Action1</Tag>
            <Tag variant="outline">Action2</Tag>
          </div>

          <div className="form-row-grid">
            <FormField label="Expiration Date of Current Stroke Certification">
              <CustomDatePicker
                value={strokeExp}
                onChange={(e) => {
                  setStrokeExp(e.target.value);
                  handleUpdate({ strokeExpiration: e.target.value });
                }}
              />
            </FormField>

            <FormField label="Date of Application">
              <CustomDatePicker
                value={appDate}
                onChange={(e) => {
                  setAppDate(e.target.value);
                  handleUpdate({ applicationDate: e.target.value });
                }}
              />
            </FormField>
          </div>

          <FormField label="Dates of last twenty-five thrombolytic administrations">
            <CustomDatePicker
              onChange={(e) => handleAddDate(e, 'thrombolytic')}
              placeholder="mm/dd/yyyy , mm/dd/yyyy"
            />
          </FormField>
          <div className="blue-pill-grid">
            {thrombolyticDates.map((date, idx) => (
              <Tag key={idx} variant="solid" onDelete={() => removeDate(date, 'thrombolytic')}>
                {date}
              </Tag>
            ))}
          </div>

          <FormField label="Dates of last fifteen thrombectomies">
            <CustomDatePicker
              onChange={(e) => handleAddDate(e, 'thrombectomy')}
              placeholder="mm/dd/yyyy , mm/dd/yyyy"
            />
          </FormField>
          <div className="blue-pill-grid">
            {thrombectomyDates.map((date, idx) => (
              <Tag key={idx} variant="solid" onDelete={() => removeDate(date, 'thrombectomy')}>
                {date}
              </Tag>
            ))}
          </div>
        </section>
      </form>
    </div>
  );
};

export default ServicesCertifications;