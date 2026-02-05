import { memo } from 'react';
import { IconProps } from '@/types';

export const MenuIcon = memo(function MenuIcon({ 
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
        d="M3 9h18M3 15h18" 
        stroke={color} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
    </svg>
  );
});