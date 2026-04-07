import React, { createContext, useState, useContext } from 'react'

const FormContext = createContext();

export const FormProvider = ({ children }) => {
    const [formData, setFormData] = useState({});
    const [currentStep, setCurrentStep] = useState(1);

    const handleUpdate = (newData) =>{
        setFormData((prev) => ({ ...prev, ...newData }));
    };

    return (
        <FormContext.Provider value={{ formData, handleUpdate, currentStep, setCurrentStep }}>
            {children}
        </FormContext.Provider>
    )
}

export const steps = [
    "New DNV Quote Request", 
    "Facility Details", 
    "Leadership Contacts", 
    "Site Information", 
    "Services & Certifications", 
    "Review & Submit"
];

export const useFormContext = () => useContext(FormContext);