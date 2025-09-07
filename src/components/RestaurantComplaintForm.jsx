import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setBrand, setSelectedProduct, setStoreDetails } from '../features/complaintFormSlice';
import DropdownInput from './DropdownInput';
import TextInput from './TextInput';
import ComplaintTypeSection from './ComplaintTypeSection';
import ContactInformation from './ContactInformation';
import GradientButton from './GradientButton';
import { PRODUCTS_BY_BRAND, BRANDS, STORES_BY_BRAND } from '../utils/constants';
import * as Yup from 'yup';

const RestaurantComplaintForm = ({ onSubmit }) => {
  const dispatch = useDispatch();

  const { brand, selectedProduct, storeDetails, complaintType, complaintDetails, unitType, contactInformation } =
    useSelector((state) => state.complaintForm);

  const products = PRODUCTS_BY_BRAND[brand] || [];
  const [currentStep, setCurrentStep] = useState(1);
  const [stepErrors, setStepErrors] = useState({});
  const [touchedFields, setTouchedFields] = useState({}); // Unified touched state
  const totalSteps = 3;

  // ---------------- Validation Schemas ----------------
  const stepValidations = {
    1: Yup.object({
      brand: Yup.string().required('Brand is required'),
      selectedProduct: Yup.string().required('Product is required'),
      storeDetails: Yup.object({
        storeId: Yup.string().required('Store ID is required'),
        contactPerson: Yup.string().required('Contact person is required'),
        phone: Yup.string()
          .matches(/^\+?[0-9]{10,15}$/, 'Phone number is not valid')
          .required('Phone number is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
      }),
    }),
    2: Yup.object().shape({
      complaintType: Yup.string().required('Complaint type is required'),
      complaintDetails: Yup.object().shape({
        investigationReport: Yup.mixed().when('$complaintType', {
          is: 'Food Poisoning',
          then: (schema) => schema.required('Investigation report is required'),
          otherwise: (schema) => schema.notRequired(),
        }),
        foreignMaterialType: Yup.string().when('$complaintType', {
          is: 'Foreign Materials',
          then: (schema) => schema.required('Foreign material type is required'),
        }),
        foodSafetyIssues: Yup.array().when('$complaintType', {
          is: 'Food Safety Issues',
          then: (schema) => schema.min(1, 'Select at least one food safety issue'),
        }),
        qualityIssues: Yup.array().when('$complaintType', {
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

  const markFieldTouched = (field) => {
    setTouchedFields((prev) => ({ ...prev, [field]: false }));
  };

  const validateCurrentStep = async () => {
    let currentData = {};
    switch (currentStep) {
      case 1:
        currentData = { brand, selectedProduct, storeDetails };
        break;
      case 2:
        currentData = { complaintType, complaintDetails, unitType };
        break;
      case 3:
        currentData = { contactInformation };
        break;
      default:
        break;
    }

    try {
      await stepValidations[currentStep].validate(currentData, {
        abortEarly: false,
        context: { complaintType },
      });
      setStepErrors((prev) => ({ ...prev, [currentStep]: {} }));
      return true;
    } catch (validationErrors) {
      const newErrors = {};
      validationErrors.inner?.forEach((error) => {
        newErrors[error.path] = error.message;
      });
      setStepErrors((prev) => ({ ...prev, [currentStep]: newErrors }));

      // mark all current step fields as touched
      const stepFields = getStepFields(currentStep);
      const newTouched = {};
      stepFields.forEach((field) => (newTouched[field] = true));
      setTouchedFields((prev) => ({ ...prev, ...newTouched }));

      return false;
    }
  };

  const nextStep = async () => {
    const isValid = await validateCurrentStep();
    if (isValid && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleFinalSubmit = async () => {
    const isValid = await validateCurrentStep();
    if (isValid) {
      onSubmit();
    }
  };

  const getStepFields = (step) => {
    switch (step) {
      case 1:
        return ['brand', 'selectedProduct', 'storeDetails.storeId', 'storeDetails.contactPerson', 'storeDetails.phone', 'storeDetails.email'];
      case 2:
        return ['complaintType', 'unitType'];
      case 3:
        return ['contactInformation.fullName', 'contactInformation.email', 'contactInformation.phone', 'contactInformation.address'];
      default:
        return [];
    }
  };

  const combinedErrors = { ...stepErrors[currentStep] };
  const combinedTouched = { ...touchedFields };

  // ---------------- Handlers ----------------
  const handleBrandChange = (value) => {
  dispatch(setBrand(value));

  // Auto-fill store details
  if (STORES_BY_BRAND[value]) {
    dispatch(setStoreDetails(STORES_BY_BRAND[value]));

    // Mark fields as touched
    Object.keys(STORES_BY_BRAND[value]).forEach((field) =>
      markFieldTouched(`storeDetails.${field}`)
    );
  } else {
    dispatch(setStoreDetails({ storeId: '', contactPerson: '', phone: '', email: '' }));
  }

  markFieldTouched('brand');
};

  const handleProductChange = (value) => {
    dispatch(setSelectedProduct(value));
    markFieldTouched('selectedProduct');
  };

  const handleStoreDetailsChange = (field, value) => {
    dispatch(setStoreDetails({ [field]: value }));
    markFieldTouched(`storeDetails.${field}`);
  };

  // ---------------- Render ----------------
  const renderStepIndicator = () => (
    <div className="step-indicator">
      <div className="step-progress">
        {[1, 2, 3].map((step) => (
          <div key={step} className={`step ${currentStep >= step ? 'active' : ''}`}>
            <div className="step-number">{step}</div>
            <div className="step-label">
              {step === 1 && 'Restaurant Info'}
              {step === 2 && 'Complaint Details'}
              {step === 3 && 'Contact Info'}
            </div>
          </div>
        ))}
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}></div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="card">
            <h3>Restaurant Information</h3>
            <div className="grid">
              <div className="col-12 md:col-6">
                <DropdownInput
                  label="Brand *"
                  name="brand"
                  value={brand}
                  onChange={(e) => handleBrandChange(e.value)}
                  options={BRANDS}
                  placeholder="Select Brand"
                  error={combinedErrors['brand']}
                  touched={combinedTouched['brand']}
                />
              </div>
              <div className="col-12 md:col-6">
                <DropdownInput
                  label="Product *"
                  name="product"
                  value={selectedProduct}
                  onChange={(e) => handleProductChange(e.value)}
                  options={products}
                  placeholder="Select Product"
                  error={combinedErrors['selectedProduct']}
                  touched={combinedTouched['selectedProduct']}
                  disabled={!brand}
                />
              </div>
              {['storeId', 'contactPerson', 'phone', 'email'].map((field) => (
                <div className="col-12 md:col-6" key={field}>
                  <TextInput
                    label={`${field === 'storeId' ? 'Store ID' : field.replace(/([A-Z])/g, ' $1')} *`}
                    name={field}
                    value={storeDetails[field]}
                    onChange={(e) => handleStoreDetailsChange(field, e.target.value)}
                    error={combinedErrors[`storeDetails.${field}`]}
                    touched={combinedTouched[`storeDetails.${field}`]}
                    disabled={true}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      case 2:
        return <ComplaintTypeSection errors={combinedErrors} touched={combinedTouched} onFieldTouch={markFieldTouched} />;
      case 3:
        return <ContactInformation errors={combinedErrors} touched={combinedTouched} onFieldTouch={markFieldTouched} />;
      default:
        return null;
    }
  };

  const renderNavigationButtons = () => (
    <div className="navigation-buttons">
      <div className="nav-button-left">
        {currentStep > 1 && (
          <GradientButton
            text="Previous"
            onClick={prevStep}
            size="medium"
            style={{ background: 'transparent', border: '2px solid #0066bf', color: '#0066bf' }}
          />
        )}
      </div>

      <div className="nav-button-right">
        {currentStep < totalSteps ? (
          <GradientButton text="Next" onClick={nextStep} size="medium" />
        ) : (
          <GradientButton
            text="Submit"
            onClick={handleFinalSubmit}
            size="medium"
            type="button"
          />
        )}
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

export default RestaurantComplaintForm;
