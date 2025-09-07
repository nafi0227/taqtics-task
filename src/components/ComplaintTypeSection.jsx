import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setComplaintType, setComplaintDetails, setUnitType } from '../features/complaintFormSlice';
import DropdownInput from './DropdownInput';
import FileUploader from './FileUploader';
import { Checkbox } from 'primereact/checkbox';
import { Message } from 'primereact/message';
import { 
  RESTAURANT_COMPLAINT_TYPES, 
  WAREHOUSE_COMPLAINT_TYPES, 
  FOREIGN_MATERIAL_TYPES, 
  FOOD_SAFETY_ISSUES, 
  QUALITY_ISSUES,
  SERVICE_ISSUES,
  WAREHOUSE_ISSUES,
  UNIT_TYPES 
} from '../utils/constants';
import TextInput from './TextInput';

const ComplaintTypeSection = ({ errors, touched, onFieldTouch }) => {
  const dispatch = useDispatch();
  const { complaintType, complaintDetails, unitType, locationType } = useSelector((state) => state.complaintForm);

  // Get complaint types by location
  const getComplaintTypes = () => {
    if (locationType === 'Restaurant Brand') return Object.values(RESTAURANT_COMPLAINT_TYPES);
    if (locationType === 'Warehouse/Distribution Center') return Object.values(WAREHOUSE_COMPLAINT_TYPES);
    return [];
  };

  const complaintTypes = getComplaintTypes();

  const handleCheckboxChange = (category, value, checked) => {
    const currentValues = complaintDetails[category] || [];
    const newValues = checked
      ? [...currentValues, value]
      : currentValues.filter((item) => item !== value);

    dispatch(setComplaintDetails({ [category]: newValues }));
    if (onFieldTouch) onFieldTouch(`complaintDetails.${category}`);
  };

  const handleFileUpload = (e) => {
    if (e.files && e.files.length > 0) {
      const file = e.files[0];
      dispatch(
        setComplaintDetails({
          investigationReport: {
            name: file.name,
            size: file.size,
            type: file.type,
            lastModified: file.lastModified,
          },
        })
      );
      if (onFieldTouch) onFieldTouch('complaintDetails.investigationReport');
    }
  };

  const handleComplaintTypeChange = (value) => {
    dispatch(setComplaintType(value));
    if (onFieldTouch) onFieldTouch('complaintType');
  };

  const handleUnitTypeChange = (value) => {
    dispatch(setUnitType(value));
    if (onFieldTouch) onFieldTouch('unitType');
  };

  // Helper: check if field has error
  const hasError = (fieldPath) => {
    if (!errors || !touched) return false;

    const pathParts = fieldPath.split('.');
    let currentErrors = errors;
    let currentTouched = touched;

    for (const part of pathParts) {
      currentErrors = currentErrors?.[part] ?? null;
      currentTouched = currentTouched?.[part] ?? null;
    }

    return currentErrors && currentTouched;
  };

  // Helper: get error message
  const getErrorMessage = (fieldPath) => {
    if (!errors) return '';
    const pathParts = fieldPath.split('.');
    let current = errors;

    for (const part of pathParts) {
      current = current?.[part] ?? null;
    }

    return typeof current === 'string' ? current : '';
  };

  // Render complaint-specific fields
  const renderComplaintSpecificFields = () => {
    if (!complaintType) return null;

    if (locationType === 'Restaurant Brand') {
      switch (complaintType) {
        case RESTAURANT_COMPLAINT_TYPES.FOOD_POISONING:
          return (
            <div className="col-12">
              <FileUploader
                label="Investigation Report"
                name="investigationReport"
                onSelect={handleFileUpload}
                error={errors.complaintDetails?.investigationReport}
                touched={touched.complaintDetails?.investigationReport}
                required
              />
            </div>
          );

        case RESTAURANT_COMPLAINT_TYPES.FOREIGN_MATERIALS:
          return (
            <div className="col-12">
              <DropdownInput
                label="Foreign Material Type"
                name="foreignMaterialType"
                value={complaintDetails.foreignMaterialType}
                onChange={(e) => dispatch(setComplaintDetails({ foreignMaterialType: e.value }))}
                options={FOREIGN_MATERIAL_TYPES}
                placeholder="Select Material Type"
                error={errors.complaintDetails?.foreignMaterialType}
                touched={touched.complaintDetails?.foreignMaterialType}
                required
              />
            </div>
          );

        case RESTAURANT_COMPLAINT_TYPES.FOOD_SAFETY:
          return (
            <div className="col-12">
              <label>Food Safety Issues *</label>
              <div className="grid mt-2">
                {FOOD_SAFETY_ISSUES.map((issue) => (
                  <div key={issue} className="col-12 md:col-6">
                    <div className="field-checkbox">
                      <Checkbox
                        inputId={`foodSafety-${issue}`}
                        value={issue}
                        checked={complaintDetails.foodSafetyIssues?.includes(issue) || false}
                        onChange={(e) => handleCheckboxChange('foodSafetyIssues', issue, e.checked)}
                      />
                      <label htmlFor={`foodSafety-${issue}`} className="ml-2">{issue}</label>
                    </div>
                  </div>
                ))}
              </div>
              {hasError('complaintDetails.foodSafetyIssues') && (
                <Message severity="error" text={getErrorMessage('complaintDetails.foodSafetyIssues')} className="mt-2" />
              )}
            </div>
          );

        case RESTAURANT_COMPLAINT_TYPES.QUALITY_ISSUES:
          return (
            <div className="col-12">
              <label>Quality Issues *</label>
              <div className="grid mt-2">
                {QUALITY_ISSUES.map((issue) => (
                  <div key={issue} className="col-12 md:col-6">
                    <div className="field-checkbox">
                      <Checkbox
                        inputId={`quality-${issue}`}
                        value={issue}
                        checked={complaintDetails.qualityIssues?.includes(issue) || false}
                        onChange={(e) => handleCheckboxChange('qualityIssues', issue, e.checked)}
                      />
                      <label htmlFor={`quality-${issue}`} className="ml-2">{issue}</label>
                    </div>
                  </div>
                ))}
              </div>
              {hasError('complaintDetails.qualityIssues') && (
                <Message severity="error" text={getErrorMessage('complaintDetails.qualityIssues')} className="mt-2" />
              )}
            </div>
          );

        case RESTAURANT_COMPLAINT_TYPES.SERVICE_ISSUES:
          return (
            <div className="col-12">
              <label>Service Issues *</label>
              <div className="grid mt-2">
                {SERVICE_ISSUES.map((issue) => (
                  <div key={issue} className="col-12 md:col-6">
                    <div className="field-checkbox">
                      <Checkbox
                        inputId={`service-${issue}`}
                        value={issue}
                        checked={complaintDetails.serviceIssues?.includes(issue) || false}
                        onChange={(e) => handleCheckboxChange('serviceIssues', issue, e.checked)}
                      />
                      <label htmlFor={`service-${issue}`} className="ml-2">{issue}</label>
                    </div>
                  </div>
                ))}
              </div>
              {hasError('complaintDetails.serviceIssues') && (
                <Message severity="error" text={getErrorMessage('complaintDetails.serviceIssues')} className="mt-2" />
              )}
            </div>
          );

        default:
          return null;
      }
    }

    if (locationType === 'Warehouse/Distribution Center') {
      switch (complaintType) {
        case WAREHOUSE_COMPLAINT_TYPES.DAMAGED_GOODS:
          return (
            <div className="col-12">
              <TextInput
                label="Damage Description"
                name="damageDescription"
                value={complaintDetails.damageDescription || ''}
                onChange={(e) => dispatch(setComplaintDetails({ damageDescription: e.target.value }))}
                error={errors.complaintDetails?.damageDescription}
                touched={touched.complaintDetails?.damageDescription}
                required
              />
            </div>
          );

        case WAREHOUSE_COMPLAINT_TYPES.TEMPERATURE_ISSUES:
          return (
            <div className="col-12">
              <TextInput
                label="Temperature Reading"
                name="temperatureReading"
                value={complaintDetails.temperatureReading || ''}
                onChange={(e) => dispatch(setComplaintDetails({ temperatureReading: e.target.value }))}
                error={errors.complaintDetails?.temperatureReading}
                touched={touched.complaintDetails?.temperatureReading}
                required
              />
            </div>
          );

        case WAREHOUSE_COMPLAINT_TYPES.INVENTORY_MISMATCH:
          return (
            <div className="col-12">
              <TextInput
                label="Expected Quantity"
                name="expectedQuantity"
                value={complaintDetails.expectedQuantity || ''}
                onChange={(e) => dispatch(setComplaintDetails({ expectedQuantity: e.target.value }))}
                error={errors.complaintDetails?.expectedQuantity}
                touched={touched.complaintDetails?.expectedQuantity}
                required
              />
              <TextInput
                label="Actual Quantity"
                name="actualQuantity"
                value={complaintDetails.actualQuantity || ''}
                onChange={(e) => dispatch(setComplaintDetails({ actualQuantity: e.target.value }))}
                error={errors.complaintDetails?.actualQuantity} 
                touched={touched.complaintDetails?.actualQuantity}
                required
                className="mt-2"
              />
            </div>
          );

        case WAREHOUSE_COMPLAINT_TYPES.SAFETY_VIOLATIONS:
          return (
            <div className="col-12">
              <label>Safety Violation Types *</label>
              <div className="grid mt-2">
                {WAREHOUSE_ISSUES.map((issue) => (
                  <div key={issue} className="col-12 md:col-6">
                    <div className="field-checkbox">
                      <Checkbox
                        inputId={`safety-${issue}`}
                        value={issue}
                        checked={complaintDetails.safetyIssues?.includes(issue) || false}
                        onChange={(e) => handleCheckboxChange('safetyIssues', issue, e.checked)}
                      />
                      <label htmlFor={`safety-${issue}`} className="ml-2">{issue}</label>
                    </div>
                  </div>
                ))}
              </div>
              {hasError('complaintDetails.safetyIssues') && (
                <Message severity="error" text={getErrorMessage('complaintDetails.safetyIssues')} className="mt-2" />
              )}
            </div>
          );

        default:
          return (
            <div className="col-12">
              <TextInput
                label="Additional Details"
                name="additionalDetails"
                value={complaintDetails.additionalDetails || ''}
                onChange={(e) => dispatch(setComplaintDetails({ additionalDetails: e.target.value }))}
                error={errors.complaintDetails?.additionalDetails}
                touched={touched.complaintDetails?.additionalDetails}
              />
            </div>
          );
      }
    }

    return null;
  };

  return (
    <div className="card">
      <h3>Complaint Details</h3>
      <div className="grid">
        <div className="col-12">
          <DropdownInput
            label="Complaint Type"
            name="complaintType"
            value={complaintType}
            onChange={(e) => handleComplaintTypeChange(e.value)}
            options={complaintTypes}
            placeholder="Select Complaint Type"
            error={errors.complaintType}
            touched={touched.complaintType}
            required
          />
        </div>

        {renderComplaintSpecificFields()}

        <div className="col-12">
          <DropdownInput
            label="Unit Type"
            name="unitType"
            value={unitType}
            onChange={(e) => handleUnitTypeChange(e.value)}
            options={UNIT_TYPES}
            placeholder="Select Unit Type"
            error={errors.unitType}
            touched={touched.unitType}
            required
          />
        </div>

        {unitType === 'Carton' && (
          <div className="col-12">
            <TextInput
              label="Packaging Issues"
              name="packagingIssues"
              value={complaintDetails.packagingIssues || ''}
              onChange={(e) => dispatch(setComplaintDetails({ packagingIssues: e.target.value }))}
              error={errors.complaintDetails?.packagingIssues}
              touched={touched.complaintDetails?.packagingIssues}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintTypeSection;
