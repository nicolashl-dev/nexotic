import { memo } from 'react';
import { IconProps } from '@/types';

interface ChevronIconProps extends IconProps {
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const ChevronIcon = memo(function ChevronIcon({ 
  size = 16, 
  color = 'currentColor',
  className = '',
  direction = 'down',
  ...props 
}: ChevronIconProps) {
  const getRotation = () => {
    switch (direction) {
      case 'up': return 'rotate-180';
      case 'down': return 'rotate-0';
      case 'left': return 'rotate-90';
      case 'right': return '-rotate-90';
      default: return 'rotate-0';
    }
  };

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill={color} 
      className={`transform transition-transform duration-300 ${getRotation()} ${className}`}
      {...props}
    >
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M12 13.9393L6.53033 8.46967L5.46967 9.53033L10.409 14.4697C11.2877 15.3483 12.7123 15.3484 13.591 14.4697L18.5303 9.53033L17.4697 8.46967L12 13.9393Z" 
      />
    </svg>
  );
});