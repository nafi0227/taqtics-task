import * as Yup from 'yup';

export const contactInfoValidation = Yup.object({
  fullName: Yup.string().required('Full name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  phone: Yup.string()
    .matches(/^\+?[0-9]{10,15}$/, 'Phone number is not valid')
    .required('Phone number is required'),
  address: Yup.string().required('Address is required'),
});

export const storeDetailsValidation = Yup.object({
  storeId: Yup.string().required('Store ID is required'),
  contactPerson: Yup.string().required('Contact person is required'),
  phone: Yup.string()
    .matches(/^\+?[0-9]{10,15}$/, 'Phone number is not valid')
    .required('Phone number is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
});

export const warehouseDetailsValidation = Yup.object({
  name: Yup.string().required('Warehouse name is required'),
  location: Yup.string().required('Location is required'),
  managerName: Yup.string().required('Manager name is required'),
  managerPhone: Yup.string()
    .matches(/^\+?[0-9]{10,15}$/, 'Phone number is not valid')
    .required('Manager phone is required'),
  managerEmail: Yup.string().email('Invalid email address').required('Manager email is required'),
});