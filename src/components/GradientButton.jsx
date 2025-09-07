import React from 'react';
import PropTypes from 'prop-types';

const GradientButton = ({ 
  text = "Select", 
  onClick, 
  icon,
  type = "button",
  disabled = false,
  size = "medium",
  fullWidth = false
}) => {
  const buttonStyle = {
    backgroundImage: 'linear-gradient(90deg, #0066bf 30%, #a64091 100%)',
    color: 'white',
    padding: size === 'small' ? '8px 16px' : size === 'large' ? '12px 32px' : '10px 24px',
    border: 'none',
    borderRadius: '8px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontSize: size === 'small' ? '14px' : size === 'large' ? '18px' : '16px',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    opacity: disabled ? 0.7 : 1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: fullWidth ? '100%' : 'auto',
    position: 'relative',
    overflow: 'hidden',
    margin: '0 auto',
    textAlign: 'center',
    verticalAlign: 'middle',
    lineHeight: '1.5',
  };

  const handleMouseEnter = (e) => {
    if (!disabled) {
      e.target.style.transform = 'translateY(-2px)';
      e.target.style.boxShadow = '0 6px 15px rgba(0, 0, 0, 0.2)';
    }
  };

  const handleMouseLeave = (e) => {
    if (!disabled) {
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = 'none';
    }
  };

  const handleMouseDown = (e) => {
    if (!disabled) {
      e.target.style.transform = 'translateY(1px)';
    }
  };

  const handleMouseUp = (e) => {
    if (!disabled) {
      e.target.style.transform = 'translateY(-2px)';
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', width: fullWidth ? '100%' : 'auto' }}>
      <button
        style={buttonStyle}
        onClick={disabled ? undefined : onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        type={type}
        disabled={disabled}
      >
        {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
        {text}
      </button>
    </div>
  );
};

GradientButton.propTypes = {
  text: PropTypes.string,
  onClick: PropTypes.func,
  icon: PropTypes.element,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  disabled: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  fullWidth: PropTypes.bool,
};

export default GradientButton;