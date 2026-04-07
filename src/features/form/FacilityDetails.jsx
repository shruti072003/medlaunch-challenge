import React from 'react';
import { useForm } from 'react-hook-form';
import { useFormContext } from '../../context/FormContext';
import { FormField } from '../../components/ui';
import './FacilityDetails.css';

const facilityOptions = [
  { id: 'short-term', label: 'Short-Term Acute Care' },
  { id: 'long-term', label: 'Long-Term Acute Care' },
  { id: 'critical-access', label: 'Critical Access' },
  { id: 'childrens', label: 'Children\'s' },
  { id: 'psychiatric', label: 'Free-Standing Psychiatric' },
  { id: 'other', label: 'Other' }
];

const FacilityDetails = ({ id }) => {
  const { formData, handleUpdate, setCurrentStep } = useFormContext();
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: formData
  });

  const onSubmit = (data) => {
    handleUpdate(data);
    setCurrentStep(3); // Leadership Contacts
  };

  return (
    <div className="step-container">
      <form id={id} onSubmit={handleSubmit(onSubmit)} className="step-content">
        <section className="form-section">
          <h3 className="section-title">Facility and Organization Type</h3>
          
          <FormField label="Facility Type" required error={errors.facilityType}>
            <div className="radio-options">
              {facilityOptions.map((option) => (
                <div key={option.id} className="radio-item">
                  <input
                    type="radio"
                    id={option.id}
                    value={option.id}
                    {...register("facilityType", { required: "Please select a facility type" })}
                  />
                  <label htmlFor={option.id}>{option.label}</label>
                </div>
              ))}
            </div>
          </FormField>
        </section>
      </form>
    </div>
  );
};

export default FacilityDetails;