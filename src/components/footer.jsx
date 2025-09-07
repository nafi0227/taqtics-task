import React from 'react';
import logo from '../assets/logo.png'

// Example base64 encoded image (replace with your actual base64)


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <img 
          src={logo}
          alt="Company Logo" 
          className="footer-image"
          width={'10%'}
          height={40}

        />
        <div className="footer-text">
          <p>&copy; 2025 taqtics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;