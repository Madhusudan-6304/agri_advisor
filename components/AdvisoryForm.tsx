
import React, { useState } from 'react';
import { FarmData } from '../types';
import { CROP_OPTIONS, SOIL_TYPE_OPTIONS } from '../constants';

interface AdvisoryFormProps {
  onSubmit: (data: FarmData) => void;
  isLoading: boolean;
}

export const AdvisoryForm: React.FC<AdvisoryFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<FarmData>({
    location: '',
    crop: CROP_OPTIONS[0],
    soilType: SOIL_TYPE_OPTIONS[0],
    sowingDate: '',
    soilMoisture: 'Normal',
    temperature: '25',
    observations: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold text-center text-brand-dark mb-6">Enter Your Farm Details</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Location */}
        <div className="col-span-1 md:col-span-2">
          <label htmlFor="location" className="block text-sm font-medium text-brand-gray mb-1">Location (City, State/Country)</label>
          <input
            type="text"
            name="location"
            id="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Nagpur, Maharashtra, India"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"
          />
        </div>

        {/* Crop */}
        <div>
          <label htmlFor="crop" className="block text-sm font-medium text-brand-gray mb-1">Crop</label>
          <select
            name="crop"
            id="crop"
            value={formData.crop}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"
          >
            {CROP_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>

        {/* Soil Type */}
        <div>
          <label htmlFor="soilType" className="block text-sm font-medium text-brand-gray mb-1">Soil Type</label>
          <select
            name="soilType"
            id="soilType"
            value={formData.soilType}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"
          >
            {SOIL_TYPE_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>

        {/* Sowing Date */}
        <div>
          <label htmlFor="sowingDate" className="block text-sm font-medium text-brand-gray mb-1">Sowing Date</label>
          <input
            type="date"
            name="sowingDate"
            id="sowingDate"
            value={formData.sowingDate}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"
          />
        </div>
        
        {/* Soil Moisture */}
        <div>
          <label htmlFor="soilMoisture" className="block text-sm font-medium text-brand-gray mb-1">Soil Moisture</label>
          <select
            name="soilMoisture"
            id="soilMoisture"
            value={formData.soilMoisture}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"
          >
            <option>Dry</option>
            <option>Normal</option>
            <option>Wet</option>
          </select>
        </div>

        {/* Temperature */}
        <div className="col-span-1 md:col-span-2">
          <label htmlFor="temperature" className="block text-sm font-medium text-brand-gray mb-1">Current Temperature (°C)</label>
          <input
            type="number"
            name="temperature"
            id="temperature"
            value={formData.temperature}
            onChange={handleChange}
            placeholder="e.g., 25"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"
          />
        </div>

        {/* Observations */}
        <div className="col-span-1 md:col-span-2">
          <label htmlFor="observations" className="block text-sm font-medium text-brand-gray mb-1">Observations (optional)</label>
          <textarea
            name="observations"
            id="observations"
            rows={3}
            value={formData.observations}
            onChange={handleChange}
            placeholder="e.g., Yellow spots on leaves, presence of whiteflies..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"
          />
        </div>

        {/* Submit Button */}
        <div className="col-span-1 md:col-span-2 text-center">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full md:w-auto inline-flex justify-center items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-brand-green hover:bg-brand-dark-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {isLoading ? 'Generating Advice...' : 'Get AI Advice'}
          </button>
        </div>
      </form>
    </div>
  );
};
