import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';
import './Button.css';

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  disabled = false,
  loading = false,
  startIcon,
  endIcon,
  onClick,
  className = '',
  type = 'button',
  as: Component = 'button',
  href,
  ...props
}, ref) => {
  const buttonClasses = [
    'btn',
    `btn-${variant}`,
    `btn-${size}`,
    fullWidth && 'btn-block',
    loading && 'btn-loading',
    disabled && 'btn-disabled',
    className
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {loading && (
        <span className="btn-spinner" aria-hidden="true">
          <span className="btn-spinner-inner" />
        </span>
      )}
      
      {!loading && startIcon && (
        <span className="btn-icon btn-icon--start" aria-hidden="true">
          {startIcon}
        </span>
      )}
      
      <span className="btn-content">
        {children}
      </span>
      
      {!loading && endIcon && (
        <span className="btn-icon btn-icon--end" aria-hidden="true">
          {endIcon}
        </span>
      )}
    </>
  );

  const commonProps = {
    className: buttonClasses,
    disabled: disabled || loading,
    'aria-busy': loading,
    'aria-disabled': disabled || loading,
    ref,
    ...props
  };

  if (Component === 'a' || href) {
    return (
      <a href={href} {...commonProps}>
        {content}
      </a>
    );
  }

  return (
    <Component
      type={type}
      onClick={onClick}
      {...commonProps}
    >
      {content}
    </Component>
  );
});

Button.displayName = 'Button';

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf([
    'primary',
    'secondary',
    'outline',
    'ghost',
    'danger',
    'success',
    'warning',
    'text'
  ]),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  startIcon: PropTypes.node,
  endIcon: PropTypes.node,
  onClick: PropTypes.func,
  className: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  as: PropTypes.elementType,
  href: PropTypes.string,
};

Button.defaultProps = {
  variant: 'primary',
  size: 'medium',
  fullWidth: false,
  disabled: false,
  loading: false,
  type: 'button',
};

export default Button;