import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  locationType: '',
  brand: '',
  selectedProduct: '',
  storeDetails: {
    storeId: '',
    contactPerson: '',
    phone: '',
    email: '',
  },
  warehouseDetails: {
    name: '',
    location: '',
    managerName: '',
    managerPhone: '',
    managerEmail: '',
  },
  complaintType: '',
  complaintDetails: {
    investigationReport: null,
    foreignMaterialType: '',
    foodSafetyIssues: [],
    qualityIssues: [],
    packagingIssues: '',
  },
  contactInformation: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
  },
  unitType: '',
  submittedComplaints: [],
};

export const complaintFormSlice = createSlice({
  name: 'complaintForm',
  initialState,
  reducers: {
    setLocationType: (state, action) => {
      state.locationType = action.payload;
    },
    setBrand: (state, action) => {
      state.brand = action.payload;
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    setStoreDetails: (state, action) => {
      state.storeDetails = { ...state.storeDetails, ...action.payload };
    },
    setWarehouseDetails: (state, action) => {
      state.warehouseDetails = { ...state.warehouseDetails, ...action.payload };
    },
    setComplaintType: (state, action) => {
      state.complaintType = action.payload;
    },
    setComplaintDetails: (state, action) => {
        // Handle file uploads specifically
        if (action.payload.investigationReport) {
          const file = action.payload.investigationReport;
          state.complaintDetails.investigationReport = {
            name: file.name,
            size: file.size,
            type: file.type,
            lastModified: file.lastModified,
            // Don't store the actual file content in Redux
          };
        } else {
          state.complaintDetails = { 
            ...state.complaintDetails, 
            ...action.payload 
          };
        }
      },
    setContactInformation: (state, action) => {
      state.contactInformation = { ...state.contactInformation, ...action.payload };
    },
    setUnitType: (state, action) => {
      state.unitType = action.payload;
    },
    submitComplaint: (state) => {
      const complaint = {
        id: Date.now(),
        date: new Date().toISOString(),
        locationType: state.locationType,
        brand: state.brand,
        selectedProduct: state.selectedProduct,
        storeDetails: state.storeDetails,
        warehouseDetails: state.warehouseDetails,
        complaintType: state.complaintType,
        complaintDetails: state.complaintDetails,
        contactInformation: state.contactInformation,
        unitType: state.unitType,
        status: 'Submitted',
      };
      state.submittedComplaints.push(complaint);
    },
    resetForm: (state) => {
      state.locationType = '';
      state.brand = '';
      state.selectedProduct = '';
      state.storeDetails = {
        storeId: '',
        contactPerson: '',
        phone: '',
        email: '',
      };
      state.warehouseDetails = {
        name: '',
        location: '',
        managerName: '',
        managerPhone: '',
        managerEmail: '',
      };
      state.complaintType = '';
      state.complaintDetails = {
        investigationReport: null,
        foreignMaterialType: '',
        foodSafetyIssues: [],
        qualityIssues: [],
        packagingIssues: '',
      };
      state.contactInformation = {
        fullName: '',
        email: '',
        phone: '',
        address: '',
      };
      state.unitType = '';
    },
  },
});

export const {
  setLocationType,
  setBrand,
  setSelectedProduct,
  setStoreDetails,
  setWarehouseDetails,
  setComplaintType,
  setComplaintDetails,
  setContactInformation,
  setUnitType,
  submitComplaint,
  resetForm,
} = complaintFormSlice.actions;

export default complaintFormSlice.reducer;