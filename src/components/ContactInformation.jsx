import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setContactInformation } from '../features/complaintFormSlice';
import TextInput from './TextInput';

const ContactInformation = ({ errors, touched, onFieldTouch }) => {
  const dispatch = useDispatch();
  const { contactInformation } = useSelector((state) => state.complaintForm);

  const handleChange = (field, value) => {
    dispatch(setContactInformation({ [field]: value }));
    onFieldTouch(field);
  };

  return (
    <div className="card">
      <h3>Contact Information</h3>
      <div className="grid">
        <div className="col-12 md:col-6">
          <TextInput
            label="Full Name"
            name="fullName"
            value={contactInformation.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            error={errors.contactInformation?.fullName}
            touched={touched.contactInformation?.fullName}
            required
          />
        </div>

        <div className="col-12 md:col-6">
          <TextInput
            label="Email"
            name="email"
            value={contactInformation.email}
            onChange={(e) => handleChange('email', e.target.value)}
            error={errors.contactInformation?.email}
            touched={touched.contactInformation?.email}
            required
          />
        </div>

        <div className="col-12 md:col-6">
          <TextInput
            label="Phone"
            name="phone"
            value={contactInformation.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            error={errors.contactInformation?.phone}
            touched={touched.contactInformation?.phone}
            required
          />
        </div>

        <div className="col-12 md:col-6">
          <TextInput
            label="Address"
            name="address"
            value={contactInformation.address}
            onChange={(e) => handleChange('address', e.target.value)}
            error={errors.contactInformation?.address}
            touched={touched.contactInformation?.address}
            required
          />
        </div>
      </div>
    </div>
  );
};

export default ContactInformation;
