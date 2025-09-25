
export interface FarmData {
  location: string;
  crop: string;
  soilType: string;
  sowingDate: string;
  soilMoisture: string;
  temperature: string;
  observations: string;
}

export enum AdvisoryCategory {
  SOWING = 'Sowing',
  IRRIGATION = 'Irrigation',
  PEST_CONTROL = 'Pest Control',
  FERTILIZER = 'Fertilizer',
  CLIMATE_RESILIENCE = 'Climate Resilience',
  SUSTAINABILITY = 'Sustainability',
  GENERAL = 'General',
}

export interface Advisory {
  category: AdvisoryCategory;
  title: string;
  recommendation: string;
}
