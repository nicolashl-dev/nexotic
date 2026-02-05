import { memo } from 'react';
import { IconProps } from '@/types';

export const CheckIcon = memo(function CheckIcon({ 
  size = 16, 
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
        d="M20 6L9 17L4 12" 
        stroke={color} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
});