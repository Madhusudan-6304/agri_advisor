
import React from 'react';

interface IconProps {
  svgContent: string;
  size?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ svgContent, size = 6, className = '' }) => {
  const sizeClasses = `h-${size} w-${size}`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className={`${sizeClasses} ${className}`}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
};
