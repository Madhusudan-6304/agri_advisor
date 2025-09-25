
import React from 'react';
import { Advisory } from '../types';
import { ADVISORY_ICONS } from '../constants';

interface AdvisoryCardProps {
  advisory: Advisory;
}

export const AdvisoryCard: React.FC<AdvisoryCardProps> = ({ advisory }) => {
  const icon = ADVISORY_ICONS[advisory.category] || ADVISORY_ICONS['General'];

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <div className="flex items-start p-6">
        <div className="flex-shrink-0 h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-brand-green">
          {icon}
        </div>
        <div className="ml-5 flex-1">
          <h3 className="text-lg font-bold text-brand-dark-green">{advisory.title}</h3>
          <p className="mt-1 text-sm text-brand-gray font-semibold">{advisory.category}</p>
          <p className="mt-4 text-brand-dark leading-relaxed">
            {advisory.recommendation}
          </p>
        </div>
      </div>
    </div>
  );
};
