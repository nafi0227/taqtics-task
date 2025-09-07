import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Badge } from 'primereact/badge';
import { LOCATION_TYPES } from '../utils/constants';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/footer';
import Loader from '../components/Loader'; 

const ComplaintsDashboard = () => {
  const navigate = useNavigate();
  const { submittedComplaints } = useSelector((state) => state.complaintForm);
  const [activeTab, setActiveTab] = useState('restaurant');
  const [isLoading, setIsLoading] = useState(true); 

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); 

    return () => clearTimeout(timer);
  }, []);

  const complaintsByType = {
    restaurant: submittedComplaints.filter(c => c.locationType === LOCATION_TYPES.RESTAURANT),
    warehouse: submittedComplaints.filter(c => c.locationType === LOCATION_TYPES.WAREHOUSE),
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  const getStatusSeverity = (status) => {
    switch (status) {
      case 'Submitted': return 'info';
      case 'In Progress': return 'warning';
      case 'Resolved': return 'success';
      case 'Rejected': return 'danger';
      default: return 'info';
    }
  };

  const renderComplaintCard = (complaint) => (
    <Card key={complaint.id} className="mb-4 shadow-2">
      <div className="flex justify-content-between align-items-start mb-3">
        <div>
          <h3 className="mt-0 mb-1">
            {complaint.locationType === LOCATION_TYPES.RESTAURANT ? complaint.brand:complaint.warehouseDetails?.name }
            {complaint.selectedProduct && ` - ${complaint.selectedProduct}`}
          </h3>
          <p className="text-sm text-600 mt-0 mb-2">{formatDate(complaint.date)}</p>
        </div>
        <Badge value={complaint.status} severity={getStatusSeverity(complaint.status)} />
      </div>

      <div className="grid">
        <div className="col-12 md:col-4">
          <h4 className="text-sm font-bold mb-2">
            {complaint.locationType === LOCATION_TYPES.RESTAURANT ? 'Store Details' : 'Warehouse Details'}
          </h4>
          <div className="text-sm">
            {complaint.locationType === LOCATION_TYPES.RESTAURANT ? (
              <>
                <p><strong>Store ID:</strong> {complaint.storeDetails.storeId}</p>
                <p><strong>Contact:</strong> {complaint.storeDetails.contactPerson}</p>
                <p><strong>Phone:</strong> {complaint.storeDetails.phone}</p>
                <p><strong>Email:</strong> {complaint.storeDetails.email}</p>
              </>
            ) : (
              <>
                <p><strong>Name:</strong> {complaint.warehouseDetails.name}</p>
                <p><strong>Location:</strong> {complaint.warehouseDetails.location}</p>
                <p><strong>Manager:</strong> {complaint.warehouseDetails.managerName}</p>
                <p><strong>Contact:</strong> {complaint.warehouseDetails.managerPhone}</p>
              </>
            )}
          </div>
        </div>

        <div className="col-12 md:col-4">
          <h4 className="text-sm font-bold mb-2">Complaint Information</h4>
          <div className="text-sm">
            <p><strong>Type:</strong> {complaint.complaintType}</p>
            <p><strong>Unit:</strong> {complaint.unitType}</p>
            {complaint.complaintDetails.packagingIssues && <p><strong>Packaging Issues:</strong> {complaint.complaintDetails.packagingIssues}</p>}
            {complaint.complaintDetails.foreignMaterialType && <p><strong>Material Type:</strong> {complaint.complaintDetails.foreignMaterialType}</p>}
            {complaint.complaintDetails.foodSafetyIssues?.length > 0 && <p><strong>Safety Issues:</strong> {complaint.complaintDetails.foodSafetyIssues.join(', ')}</p>}
            {complaint.complaintDetails.qualityIssues?.length > 0 && <p><strong>Quality Issues:</strong> {complaint.complaintDetails.qualityIssues.join(', ')}</p>}
          </div>
        </div>

        <div className="col-12 md:col-4">
          <h4 className="text-sm font-bold mb-2">Contact Information</h4>
          <div className="text-sm">
            <p><strong>Name:</strong> {complaint.contactInformation.fullName}</p>
            <p><strong>Email:</strong> {complaint.contactInformation.email}</p>
            <p><strong>Phone:</strong> {complaint.contactInformation.phone}</p>
            <p><strong>Address:</strong> {complaint.contactInformation.address}</p>
          </div>
        </div>
      </div>
    </Card>
  );

  const renderEmptyState = () => (
    <div className="text-center py-6">
      <i className="pi pi-inbox text-6xl text-400 mb-3"></i>
      <h3 className="text-900 font-medium text-xl mb-2">No Complaints Found</h3>
      <p className="text-600 mb-4">There are no {activeTab} complaints submitted yet.</p>
    </div>
  );

  const renderTabContent = (type) => {
    const complaints = complaintsByType[type];
    return (
      <div>
        <div className="flex justify-content-between align-items-center mb-4">
          <h2 className="text-2xl font-semibold">{type.charAt(0).toUpperCase() + type.slice(1)} Complaints</h2>
          <span className="text-sm text-600">{complaints.length} complaint{complaints.length !== 1 ? 's' : ''}</span>
        </div>
        {complaints.length ? complaints.map(renderComplaintCard) : renderEmptyState()}
      </div>
    );
  };

  if (isLoading) {
    return (
      <Loader 
        isLoading={true}
        message="Please Wait...!"
        backdrop={true}
        size="xlarge"
        type="circle"
      />
    );
  }

  return (
    <div className="complaints-dashboard">
      <div className="flex align-items-center mb-4">
        <Button icon="pi pi-arrow-left" className="p-button-text p-button-plain" onClick={() => navigate('/')} />
        <h1 className="ml-2">Complaints Dashboard</h1>
        <Badge value={submittedComplaints.length} severity="info" className="ml-3" />
      </div>

      <div className="card mb-4">
        <div className="flex border-bottom-1 surface-border">
          {['restaurant', 'warehouse'].map((tab) => (
            <Button
              key={tab}
              label={`${tab.charAt(0).toUpperCase() + tab.slice(1)} Complaints (${complaintsByType[tab].length})`}
              className={`p-button-text ${activeTab === tab ? 'p-button-primary border-bottom-2 border-primary' : 'text-600'}`}
              onClick={() => setActiveTab(tab)}
            />
          ))}
        </div>
      </div>

      <div className="tab-content">{renderTabContent(activeTab)}</div>

      <Footer/>
    </div>
  );
};

export default ComplaintsDashboard;