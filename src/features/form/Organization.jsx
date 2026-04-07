import React from 'react';
import { useForm } from 'react-hook-form';
import { useFormContext } from '../../context/FormContext';
import { FormField } from '../../components/ui';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowsRotate } from '@fortawesome/free-solid-svg-icons';
import './Organization.css';

const Organization = ({ id }) => {
  const { formData, handleUpdate, setCurrentStep } = useFormContext();
  
  const { 
    register, 
    handleSubmit, 
    watch,
    setValue,
    formState: { errors } 
  } = useForm({
    defaultValues: formData
  });

  const isSameAsLegal = watch("sameAsLegal");
  const legalName = watch("legalName");

  // Automatically update DBA name if checkbox is checked
  React.useEffect(() => {
    if (isSameAsLegal && legalName) {
      setValue("dbaName", legalName);
    }
  }, [isSameAsLegal, legalName, setValue]);

  const onSubmit = (data) => {
    console.log("Step 1 Data Submitted:", data);
    handleUpdate(data);
    setCurrentStep(2);
  };

  return (
    <div className="step-container">
      <form id={id} onSubmit={handleSubmit(onSubmit)} className="step-content">
        
        <section className="form-section">
          <h3 className="section-title">Identify Healthcare Organization</h3>
          
          <div className="full-width">
            <FormField label="Legal Entity Name" required error={errors.legalName}>
              <input 
                {...register("legalName", { required: "Legal entity name is required" })} 
                placeholder="Enter legal entity name"
              />
            </FormField>
          </div>

          <div className="full-width">
            <FormField label="Doing Business As (d/b/a) Name" required error={errors.dbaName}>
              <input 
                {...register("dbaName", { required: "DBA name is required" })} 
                placeholder="Enter DBA name"
                disabled={isSameAsLegal}
                className={isSameAsLegal ? 'disabled-input' : ''}
              />
            </FormField>
          </div>
          
          <div className="checkbox-group">
            <input 
              type="checkbox" 
              id="sameAsLegal" 
              {...register("sameAsLegal")} 
            />
            <label htmlFor="sameAsLegal">Same as Legal Entity Name</label>
          </div>
        </section>

        <hr className="section-divider" />

        <section className="form-section">
          <h3 className="section-title">Primary Contact Information</h3>
          <p className="section-subtitle">Primary contact receives all DNV Healthcare official communications</p>
          
          <div className="form-row">
            <FormField label="First Name" required error={errors.firstName}>
              <input {...register("firstName", { required: "First name is required" })} />
            </FormField>
            <FormField label="Last Name" required error={errors.lastName}>
              <input {...register("lastName", { required: "Last name is required" })} />
            </FormField>
          </div>

          <div className="full-width">
            <FormField label="Title" required error={errors.title}>
              <input {...register("title", { required: "Title is required" })} />
            </FormField>
          </div>

          <div className="form-row">
            <FormField label="Work Phone" required error={errors.workPhone}>
              <input {...register("workPhone", { required: "Work phone is required" })} />
            </FormField>
            <FormField label="Cell Phone">
              <input {...register("cellPhone")} />
            </FormField>
          </div>

          <div className="email-section">
            <div className="email-header">
              <label className="field-label">Email <span className="required-star">*</span></label>
              <span className="refresh-icon" title="Refresh">
                <FontAwesomeIcon icon={faArrowsRotate} />
              </span>
            </div>
            <input 
              className="full-width-input"
              {...register("email", { 
                required: "Email is required",
                pattern: { 
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, 
                  message: "Invalid email address" 
                } 
              })} 
            />
            {errors.email && <span className="error-message">{errors.email.message}</span>}
            
            <div className="email-actions">
              <button type="button" className="btn-verify-link">
                Send Verification Email
              </button>
              <span className="badge-not-verified">Not verified</span>
            </div>
          </div>
        </section>
      </form>
    </div>
  );
};

export default Organization;