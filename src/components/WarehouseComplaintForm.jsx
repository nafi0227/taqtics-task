import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setWarehouseDetails } from '../features/complaintFormSlice';
import TextInput from './TextInput';
import ComplaintTypeSection from './ComplaintTypeSection';
import ContactInformation from './ContactInformation';
import GradientButton from './GradientButton';
import * as Yup from 'yup';

const WarehouseComplaintForm = ({ errors, touched, onSubmit }) => {
  const dispatch = useDispatch();
  const {
    warehouseDetails,
    complaintType,
    complaintDetails,
    unitType,
    contactInformation,
  } = useSelector((state) => state.complaintForm);

  const [currentStep, setCurrentStep] = useState(1);
  const [stepErrors, setStepErrors] = useState({});
  const [localTouched, setLocalTouched] = useState({});
  const totalSteps = 3;

  const stepValidations = {
    1: Yup.object({
      warehouseDetails: Yup.object({
        name: Yup.string().required('Warehouse name is required'),
        location: Yup.string().required('Location is required'),
        managerName: Yup.string().required('Manager name is required'),
        managerPhone: Yup.string()
          .matches(/^\+?[0-9]{10,15}$/, 'Phone number is not valid')
          .required('Manager phone is required'),
        managerEmail: Yup.string().email('Invalid email address').required('Manager email is required'),
      }),
    }),
    2: Yup.object().shape({
      complaintType: Yup.string().required('Complaint type is required'),
      complaintDetails: Yup.object().shape({
        investigationReport: Yup.mixed().when(['$complaintType'], {
          is: 'Food Poisoning',
          then: (schema) => schema.required('Investigation report is required'),
        }),
        foreignMaterialType: Yup.string().when(['$complaintType'], {
          is: 'Foreign Materials',
          then: (schema) => schema.required('Foreign material type is required'),
        }),
        foodSafetyIssues: Yup.array().when(['$complaintType'], {
          is: 'Food Safety Issues',
          then: (schema) => schema.min(1, 'Select at least one food safety issue'),
        }),
        qualityIssues: Yup.array().when(['$complaintType'], {
          is: 'Quality Issues',
          then: (schema) => schema.min(1, 'Select at least one quality issue'),
        }),
      }),
      unitType: Yup.string().required('Unit type is required'),
    }),
    3: Yup.object({
      contactInformation: Yup.object({
        fullName: Yup.string().required('Full name is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        phone: Yup.string()
          .matches(/^\+?[0-9]{10,15}$/, 'Phone number is not valid')
          .required('Phone number is required'),
        address: Yup.string().required('Address is required'),
      }),
    }),
  };

  const handleChange = (field, value) => {
    dispatch(setWarehouseDetails({ [field]: value }));
    setLocalTouched(prev => ({ ...prev, [`warehouseDetails.${field}`]: false }));
  };

  const validateCurrentStep = async () => {
    let currentData = {};
    switch (currentStep) {
      case 1: currentData = { warehouseDetails }; break;
      case 2:
        currentData = {
          complaintType,
          investigationReport: complaintDetails.investigationReport,
          foreignMaterialType: complaintDetails.foreignMaterialType,
          foodSafetyIssues: complaintDetails.foodSafetyIssues,
          qualityIssues: complaintDetails.qualityIssues,
          unitType,
        };
        break;
      case 3: currentData = { contactInformation }; break;
      default: break;
    }

    try {
      await stepValidations[currentStep].validate(currentData, { abortEarly: false });
      setStepErrors(prev => ({ ...prev, [currentStep]: {} }));
      return true;
    } catch (validationErrors) {
      const newErrors = {};
      validationErrors.inner?.forEach(error => newErrors[error.path] = error.message);
      setStepErrors(prev => ({ ...prev, [currentStep]: newErrors }));

      const stepTouched = {};
      Object.keys(newErrors).forEach(key => stepTouched[key] = true);
      setLocalTouched(prev => ({ ...prev, ...stepTouched }));

      return false;
    }
  };

  const nextStep = async () => {
    getStepFields(currentStep).forEach(field => setLocalTouched(prev => ({ ...prev, [field]: true })));
    const isValid = await validateCurrentStep();
    if (isValid && currentStep < totalSteps) setCurrentStep(currentStep + 1);
    window.scrollTo(0, 0);
  };

  const prevStep = () => { if (currentStep > 1) { setCurrentStep(currentStep - 1); window.scrollTo(0, 0); } };
  const handleFinalSubmit = async () => { if (await validateCurrentStep()) onSubmit(); };

  const getStepFields = (step) => {
    switch (step) {
      case 1: return ['warehouseDetails.name','warehouseDetails.location','warehouseDetails.managerName','warehouseDetails.managerPhone','warehouseDetails.managerEmail'];
      case 2: return ['complaintType','unitType'];
      case 3: return ['contactInformation.fullName','contactInformation.email','contactInformation.phone','contactInformation.address'];
      default: return [];
    }
  };

  const getCombinedErrors = () => ({ ...errors, ...stepErrors[currentStep] });
  const getCombinedTouched = () => ({ ...touched, ...localTouched });

  const renderStepIndicator = () => (
    <div className="step-indicator">
      <div className="step-progress">
        {[1,2,3].map(step => (
          <div key={step} className={`step ${currentStep >= step ? 'active' : ''}`}>
            <div className="step-number">{step}</div>
            <div className="step-label">
              {step === 1 && 'Warehouse Info'}
              {step === 2 && 'Complaint Details'}
              {step === 3 && 'Contact Info'}
            </div>
          </div>
        ))}
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${((currentStep-1)/(totalSteps-1))*100}%` }}></div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    const combinedErrors = getCombinedErrors();
    const combinedTouched = getCombinedTouched();

    switch(currentStep){
      case 1:
        return (
          <div className="card">
            <h3>Warehouse Information</h3>
            <div className="grid">
              {['name','location','managerName','managerPhone'].map((field, idx) => (
                <div className="col-12 md:col-6" key={field}>
                  <TextInput
                    label={`${field.replace(/([A-Z])/g, ' $1')} *`}
                    name={field}
                    value={warehouseDetails[field]}
                    onChange={(e)=>handleChange(field,e.target.value)}
                    error={combinedErrors[`warehouseDetails.${field}`]}
                    touched={combinedTouched[`warehouseDetails.${field}`]}
                  />
                </div>
              ))}
              <div className="col-12">
                <TextInput
                  label="Manager Email *"
                  name="managerEmail"
                  value={warehouseDetails.managerEmail}
                  onChange={(e)=>handleChange('managerEmail',e.target.value)}
                  error={combinedErrors['warehouseDetails.managerEmail']}
                  touched={combinedTouched['warehouseDetails.managerEmail']}
                />
              </div>
            </div>
          </div>
        );
      case 2:
        return <ComplaintTypeSection errors={combinedErrors} touched={combinedTouched} onFieldTouch={field=>setLocalTouched(prev=>({...prev,[field]:true}))}/>;
      case 3:
        return <ContactInformation errors={combinedErrors} touched={combinedTouched} onFieldTouch={field=>setLocalTouched(prev=>({...prev,[field]:true}))}/>;
      default: return null;
    }
  };

  const renderNavigationButtons = () => (
    <div className="navigation-buttons">
      <div className="nav-button-left">
        {currentStep>1 && <GradientButton text="Previous" onClick={prevStep} size="medium" style={{background:'transparent',border:'2px solid #0066bf',color:'#0066bf'}} />}
      </div>
      <div className="nav-button-right">
        {currentStep<totalSteps
          ? <GradientButton text="Next" onClick={nextStep} size="medium" />
          : <GradientButton text="Submit" onClick={handleFinalSubmit} size="medium" type="button" />}
      </div>
    </div>
  );

  return (
    <div className="stepped-form">
      {renderStepIndicator()}
      {renderStepContent()}
      {renderNavigationButtons()}
    </div>
  );
};

export default WarehouseComplaintForm;
