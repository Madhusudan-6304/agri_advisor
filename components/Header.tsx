
import React from 'react';
import { Icon } from './Icon';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <div className="text-brand-dark-green">
            <Icon svgContent='<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l6.364-6.364a6 6 0 018.486 0l6.364 6.364m-10.909-1.091l-4.5-4.5a1.5 1.5 0 010-2.121l1.061-1.061a1.5 1.5 0 012.121 0l4.5 4.5m-1.061 1.061l4.5 4.5a1.5 1.5 0 002.121 0l1.06-1.06a1.5 1.5 0 000-2.121l-4.5-4.5M12 19.5v.01" />' size={10} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-brand-dark-green ml-4">
          Agri-Advisor AI
        </h1>
      </div>
    </header>
  );
};
