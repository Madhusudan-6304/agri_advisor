
import React, { useState, useCallback } from 'react';
import { AdvisoryForm } from './components/AdvisoryForm';
import { Header } from './components/Header';
import { Advisory, FarmData } from './types';
import { getFarmingAdvice } from './services/geminiService';
import { LoadingSpinner } from './components/LoadingSpinner';
import { AdvisoryCard } from './components/AdvisoryCard';
import { IntroSection } from './components/IntroSection';

const App: React.FC = () => {
  const [advisories, setAdvisories] = useState<Advisory[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetAdvice = useCallback(async (farmData: FarmData) => {
    setIsLoading(true);
    setError(null);
    setAdvisories(null);

    try {
      const result = await getFarmingAdvice(farmData);
      setAdvisories(result);
    } catch (e) {
      console.error(e);
      setError('Failed to get advice. Please check your inputs and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-emerald-50 font-sans text-brand-dark">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <AdvisoryForm onSubmit={handleGetAdvice} isLoading={isLoading} />

          <div className="mt-12">
            {isLoading && <LoadingSpinner />}
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center" role="alert">
                <strong className="font-bold">Error:</strong>
                <span className="block sm:inline ml-2">{error}</span>
              </div>
            )}
            {!isLoading && !advisories && !error && <IntroSection />}
            {advisories && (
              <div className="space-y-6">
                 <h2 className="text-3xl font-bold text-center text-brand-dark-green mb-8">Your Personalized Agri-Plan</h2>
                {advisories.map((advisory, index) => (
                  <AdvisoryCard key={index} advisory={advisory} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-brand-gray text-sm">
        <p>Agri-Advisor AI &copy; 2024. Empowering farmers with technology.</p>
      </footer>
    </div>
  );
};

export default App;
