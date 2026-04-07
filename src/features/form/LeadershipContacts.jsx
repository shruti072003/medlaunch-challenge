import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useFormContext } from '../../context/FormContext';
import { FormField } from '../../components/ui';
import './LeadershipContacts.css';

const LeadershipContacts = ({ id }) => {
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

  const sameAsCEO = watch("sameAsPrimaryCEO");
  const sameAsDirector = watch("sameAsPrimaryDirector");
  const sameAsInvoicing = watch("sameAsPrimaryInvoicing");

  useEffect(() => {
    const syncFields = (prefix, shouldSync) => {
      if (shouldSync) {
        setValue(`${prefix}FirstName`, formData.firstName || '');
        setValue(`${prefix}LastName`, formData.lastName || '');
        setValue(`${prefix}Phone`, formData.workPhone || '');
        setValue(`${prefix}Email`, formData.email || '');
      }
    };

    syncFields('ceo', sameAsCEO);
    syncFields('director', sameAsDirector);
    syncFields('invoicing', sameAsInvoicing);
  }, [sameAsCEO, sameAsDirector, sameAsInvoicing, formData, setValue]);

  const onSubmit = (data) => {
    handleUpdate(data);
    setCurrentStep(4); // Site Information
  };

  return (
    <div className="step-container">
      <form id={id} onSubmit={handleSubmit(onSubmit)} className="step-content">
        <h3 className="leadership-section-header">Contact Information</h3>

        {/* CEO SECTION */}
        <div className="contact-card">
          <h4 className="card-title">Chief Executive Officer (CEO)</h4>
          <div className="checkbox-group-small">
            <input type="checkbox" id="ceoPrimary" {...register("sameAsPrimaryCEO")} />
            <label htmlFor="ceoPrimary">Same as Primary Contact entered in Step 1</label>
          </div>
          <div className="form-row">
            <FormField label="First Name" required error={errors.ceoFirstName}>
              <input {...register("ceoFirstName", { required: "Required" })} disabled={sameAsCEO} />
            </FormField>
            <FormField label="Last Name" required error={errors.ceoLastName}>
              <input {...register("ceoLastName", { required: "Required" })} disabled={sameAsCEO} />
            </FormField>
          </div>
          <FormField label="Phone" required error={errors.ceoPhone}>
            <input {...register("ceoPhone", { required: "Required" })} disabled={sameAsCEO} />
          </FormField>
          <FormField label="Email" required error={errors.ceoEmail}>
            <input {...register("ceoEmail", { required: "Required" })} disabled={sameAsCEO} />
          </FormField>
        </div>

        {/* DIRECTOR OF QUALITY SECTION */}
        <div className="contact-card">
          <h4 className="card-title">Director of Quality</h4>
          <div className="checkbox-group-small">
            <input type="checkbox" id="directorPrimary" {...register("sameAsPrimaryDirector")} />
            <label htmlFor="directorPrimary">Same as Primary Contact entered in Step 1</label>
          </div>
          <div className="form-row">
            <FormField label="First Name" error={errors.directorFirstName}>
              <input {...register("directorFirstName")} disabled={sameAsDirector} />
            </FormField>
            <FormField label="Last Name" error={errors.directorLastName}>
              <input {...register("directorLastName")} disabled={sameAsDirector} />
            </FormField>
          </div>
          <FormField label="Phone" error={errors.directorPhone}>
            <input {...register("directorPhone")} disabled={sameAsDirector} />
          </FormField>
          <FormField label="Email" error={errors.directorEmail}>
            <input {...register("directorEmail")} disabled={sameAsDirector} />
          </FormField>
        </div>

        {/* INVOICING CONTACT & BILLING ADDRESS */}
        <div className="contact-card">
          <h4 className="card-title">Invoicing Contact</h4>
          <div className="checkbox-group-small">
            <input type="checkbox" id="invoicingPrimary" {...register("sameAsPrimaryInvoicing")} />
            <label htmlFor="invoicingPrimary">Same as Primary Contact entered in Step 1</label>
          </div>
          <div className="form-row">
            <FormField label="First Name" required error={errors.invoicingFirstName}>
              <input {...register("invoicingFirstName", { required: "Required" })} disabled={sameAsInvoicing} />
            </FormField>
            <FormField label="Last Name" required error={errors.invoicingLastName}>
              <input {...register("invoicingLastName", { required: "Required" })} disabled={sameAsInvoicing} />
            </FormField>
          </div>
          <FormField label="Phone" required error={errors.invoicingPhone}>
            <input {...register("invoicingPhone", { required: "Required" })} disabled={sameAsInvoicing} />
          </FormField>
          <FormField label="Email" required error={errors.invoicingEmail}>
            <input {...register("invoicingEmail", { required: "Required" })} disabled={sameAsInvoicing} />
          </FormField>

          {/* Billing Address */}
          <div className="billing-address-sub-section">
            <h5 className="sub-card-title">Billing Address</h5>
            <FormField label="Street Address" required error={errors.billingStreet}>
              <input {...register("billingStreet", { required: "Required" })} />
            </FormField>
            <div className="form-row three-col">
              <FormField label="City" required error={errors.billingCity}>
                <input {...register("billingCity", { required: "Required" })} />
              </FormField>
              <FormField label="State" required error={errors.billingState}>
                <select {...register("billingState", { required: "Required" })}>
                  <option value="">Select State</option>
                  <option value="IL">Illinois</option>
                  <option value="NY">New York</option>
                  <option value="CA">California</option>
                  <option value="TX">Texas</option>
                </select>
              </FormField>
              <FormField label="ZIP Code" required error={errors.billingZip}>
                <input {...register("billingZip", { required: "Required" })} />
              </FormField>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default LeadershipContacts;