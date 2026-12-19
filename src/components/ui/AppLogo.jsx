import React from 'react';
const ashLogo = '/brand/ash-logo.svg';

const AppLogo = ({ className }) => {
  return (
    <img
      src={ashLogo}
      alt="Ash Logo"
      className={`${className} object-contain`}
    />
  );
};

export default AppLogo;