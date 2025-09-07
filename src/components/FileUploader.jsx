import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { FileUpload } from 'primereact/fileupload';
import { Button } from 'primereact/button';

const FileUploader = forwardRef(({
  label,
  name,
  onSelect,
  onClear,
  error,
  required,
  touched,
  value,
  ...props
}, ref) => {
  const fileUploadRef = useRef(null);

  useImperativeHandle(ref, () => ({
    clear: () => {
      fileUploadRef.current?.clear();
    }
  }));

  const handleClear = () => {
    fileUploadRef.current?.clear();
    onClear && onClear();
  };

  return (
    <div className="field">
      <label htmlFor={name}>
        {label}
        {required && <span style={{ color: 'red' }}> *</span>}
      </label>

      <FileUpload
        ref={fileUploadRef}
        id={name}
        name={name}
        onSelect={onSelect}
        mode="basic"
        accept="image/*,.pdf,.doc,.docx"
        maxFileSize={1000000}
        chooseLabel="Browse"
        className={touched && error ? 'p-invalid' : ''}
        {...props}
      />

      {value && (
        <div className="flex align-items-center mt-2">
          <div
            className="file-info flex-1 p-2"
            style={{
              background: '#f8f9fa',
              borderRadius: '4px',
              border: '1px dashed #dee2e6'
            }}
          >
            <small>
              <strong>Selected file:</strong> {value.name}
              <br />
              <strong>Size:</strong> {Math.round(value.size / 1024)} KB
            </small>
          </div>
          <Button
            icon="pi pi-times"
            className="p-button-text p-button-danger ml-2"
            onClick={handleClear}
            tooltip="Remove file"
          />
        </div>
      )}

      {error && (
        <span style={{ color: 'red', fontSize: '12px' }}>Attachment Required</span>
      )}
    </div>
  );
});

FileUploader.displayName = 'FileUploader';

export default FileUploader;
