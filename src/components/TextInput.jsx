import React from 'react';
import { InputText } from 'primereact/inputtext';
import { Message } from 'primereact/message';

const TextInput = ({ label, name, value, onChange, error,required=false, touched, ...props }) => {
  return (
    <div className="field">
      <label htmlFor={name} style={{textTransform:'capitalize'}}>{label}{required &&<span style={{color:'red'}}>*</span>}</label>
      <InputText
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={touched && error ? 'p-invalid' : ''}
        {...props}
      />
      {touched && error && <span style={{color:'red',fontSize:'12px'}}>{error}</span>}
    </div>
  );
};

export default TextInput;