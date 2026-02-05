import { memo } from 'react';
import { IconProps } from '@/types';

export const CloseIcon = memo(function CloseIcon({ 
  size = 32, 
  color = 'currentColor',
  className = '',
  ...props 
}: IconProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      {...props}
    >
      <path 
        d="M18 6L6 18M6 6l12 12" 
        stroke={color} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
    </svg>
  );
});