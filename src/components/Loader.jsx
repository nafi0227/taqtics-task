import React from 'react';
import gif from '../assets/loader.gif'

const Loader = ({ 
  isLoading = false, 
  message = 'Loading...', 
  backdrop = true,
  size = 'medium',
  className = '' 
}) => {
  if (!isLoading) return null;

  // Size configurations
  const sizeConfig = {
    small: { width: 40, height: 40 },
    medium: { width: 60, height: 60 },
    large: { width: 80, height: 80 },
    xlarge: { width: 100, height: 100 }
  };

  const { width, height } = sizeConfig[size];

  return (
    <>
      {backdrop && <div className="loader-backdrop" />}
      
      <div className={`loader-container ${className}`}>
        <div className="loader-content">
          <img 
            src={gif}
            alt="Loading..."
            className="loader-spinner"
            style={{ width: `${width}px`, height: `${height}px` }}
            onError={(e) => {
              
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          
        
          <div 
            className="loader-fallback-spinner"
            style={{ 
              width: `${width}px`, 
              height: `${height}px`,
              display: 'none' 
            }}
          />
          
          {message && <p className="loader-message">{message}</p>}
        </div>
      </div>
    </>
  );
};

export default Loader;