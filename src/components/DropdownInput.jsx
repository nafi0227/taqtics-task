import React from 'react';
import { Dropdown } from 'primereact/dropdown';

const DropdownInput = ({ 
  label, 
  name, 
  value, 
  onChange, 
  required = false,
  options, 
  optionLabel, 
  optionValue, 
  placeholder, 
  error, 
  touched,
  ...props 
}) => {
  return (
    <div className="field">
      <label htmlFor={name}>
        {label}
        {required && <span style={{ color: 'red' }}> *</span>}
      </label>

      <Dropdown
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        options={options}
        optionLabel={optionLabel}
        optionValue={optionValue}
        placeholder={placeholder}
        className={touched && error ? 'p-invalid' : ''}
        {...props}
      />

      {touched && error && (
        <span style={{ color: 'red', fontSize: '12px' }}>{error}</span>
      )}
    </div>
  );
};

export default DropdownInput;
