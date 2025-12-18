import React from 'react';
import PropTypes from 'prop-types';
import './Card.css';

const Card = ({
  children,
  className = '',
  variant = 'default',
  hoverable = false,
  padding = 'medium',
  ...props
}) => {
  const baseClass = 'card';
  const variantClass = `card--${variant}`;
  const paddingClass = `card--padding-${padding}`;
  const hoverClass = hoverable ? 'card--hoverable' : '';

  const cardClasses = [
    baseClass,
    variantClass,
    paddingClass,
    hoverClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'elevated', 'outline', 'filled']),
  hoverable: PropTypes.bool,
  padding: PropTypes.oneOf(['none', 'small', 'medium', 'large'])
};

export default Card;