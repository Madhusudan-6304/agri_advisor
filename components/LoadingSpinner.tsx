
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-8">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-brand-green"></div>
      <p className="text-brand-dark-green font-semibold">Analyzing your farm data...</p>
    </div>
  );
};
