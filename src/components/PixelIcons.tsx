import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

export const PixelGamepadIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2 5H14V11H11V9H5V11H2V5Z" fill="currentColor" />
    <rect x="4" y="6" width="1" height="3" fill="#F4EBD9" />
    <rect x="3" y="7" width="3" height="1" fill="#F4EBD9" />
    <rect x="10" y="7" width="1" height="1" fill="#F4EBD9" />
    <rect x="12" y="6" width="1" height="1" fill="#F4EBD9" />
  </svg>
);

export const PixelLetterIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="1" y="3" width="14" height="10" fill="currentColor" />
    <path d="M2 4H14V5L8 9L2 5V4Z" fill="#F4EBD9" />
    <rect x="7" y="6" width="2" height="2" fill="#E06B50" />
  </svg>
);

export const PixelPhotoIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="12" height="12" fill="currentColor" />
    <rect x="4" y="4" width="8" height="6" fill="#74B49B" />
    <rect x="5" y="5" width="2" height="2" fill="#E9A838" />
    <path d="M4 9L6 7L8 9L10 6L12 9V10H4V9Z" fill="#1D1924" />
  </svg>
);

export const PixelCassetteIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="1" y="3" width="14" height="10" fill="currentColor" />
    <rect x="3" y="5" width="10" height="4" fill="#F4EBD9" />
    <rect x="4" y="6" width="2" height="2" fill="#1D1924" />
    <rect x="10" y="6" width="2" height="2" fill="#1D1924" />
    <rect x="4" y="11" width="8" height="2" fill="#E9A838" />
  </svg>
);

export const PixelHeartIcon: React.FC<IconProps> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M3 3H6V4H7V5H9V4H10V3H13V4H14V8H13V10H11V12H9V13H7V12H5V10H3V8H2V4H3V3Z"
      fill="#E06B50"
    />
  </svg>
);

export const PixelStarIcon: React.FC<IconProps> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M7 1H9V5H13V7H11V9H12V13H9V11H7V13H4V9H5V7H3V5H7V1Z"
      fill="#E9A838"
    />
  </svg>
);

export const PixelCoffeeIcon: React.FC<IconProps> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="3" y="6" width="8" height="7" fill="#463566" />
    <rect x="11" y="7" width="3" height="4" fill="#463566" />
    <rect x="11" y="8" width="2" height="2" fill="#F4EBD9" />
    <rect x="5" y="2" width="1" height="3" fill="#E06B50" />
    <rect x="8" y="2" width="1" height="3" fill="#E06B50" />
  </svg>
);

export const PixelCameraIcon: React.FC<IconProps> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="5" width="12" height="8" fill="#1D1924" />
    <rect x="5" y="3" width="4" height="2" fill="#1D1924" />
    <rect x="6" y="7" width="4" height="4" fill="#74B49B" />
    <rect x="7" y="8" width="2" height="2" fill="#F4EBD9" />
    <rect x="11" y="6" width="2" height="1" fill="#E9A838" />
  </svg>
);
