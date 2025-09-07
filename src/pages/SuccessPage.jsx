import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import GradientButton from '../components/GradientButton';

const SuccessPage = () => {
  const navigate = useNavigate();

  return (
    <div className="success-page flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <Card className="success-card p-6 shadow-2" style={{ maxWidth: 500, textAlign: 'center' }}>
        <div
          className="success-icon mb-4"
          style={{
            fontSize: '4rem',
            background: 'linear-gradient(90deg, #0066bf 30%, #a64091 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          ✓
        </div>

        <h1 className="mb-2">Complaint Submitted Successfully</h1>
        <p className="text-gray-600 mb-6">
          Your complaint has been received and will be processed shortly.
        </p>

        <div className="flex justify-content-center gap-3 flex-wrap">
          <GradientButton
            text="Submit Another Complaint"
            onClick={() => navigate('/')}
            size="large"
          />
          <GradientButton
            text="View Dashboard"
            onClick={() => navigate('/dashboard')}
            size="large"
            style={{
              background: 'transparent',
              border: '2px solid #0066bf',
              color: '#0066bf',
            }}
          />
        </div>
      </Card>
    </div>
  );
};

export default SuccessPage;
