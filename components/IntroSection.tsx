
import React from 'react';
import { Icon } from './Icon';

const Feature: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex flex-col items-center text-center p-4">
    <div className="flex-shrink-0 h-16 w-16 rounded-full bg-green-100 flex items-center justify-center text-brand-green mb-4">
      <Icon svgContent={icon} size={8} />
    </div>
    <h3 className="text-lg font-bold text-brand-dark-green">{title}</h3>
    <p className="mt-2 text-brand-gray">{children}</p>
  </div>
);

export const IntroSection: React.FC = () => {
  return (
    <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-200">
      <h2 className="text-3xl font-bold text-brand-dark-green">Welcome to Your AI Farming Assistant</h2>
      <p className="mt-4 text-lg text-brand-gray max-w-2xl mx-auto">
        Get personalized, data-driven advice to boost your crop yield and embrace sustainable practices. Simply fill out the form above with your farm's details to begin.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
        <Feature
          icon='<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />'
          title="Personalized Advice"
        >
          Tailored recommendations for your specific crop, soil, and location.
        </Feature>
        <Feature
          icon='<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />'
          title="Timely Guidance"
        >
          Actionable insights on irrigation, pest control, and fertilization.
        </Feature>
        <Feature
          icon='<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l6.364-6.364a6 6 0 018.486 0l6.364 6.364" />'
          title="Sustainable Future"
        >
          Promoting eco-friendly practices for long-term soil health and productivity.
        </Feature>
      </div>
    </div>
  );
};
