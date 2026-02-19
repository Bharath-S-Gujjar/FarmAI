import { useState } from 'react';
import heroImage from '@/assets/hero-farm.jpg';
import FarmInputForm from '@/components/FarmInputForm';
import RiskDashboard from '@/components/RiskDashboard';
import AdvisoryPanel from '@/components/AdvisoryPanel';
import FeatureImportanceChart from '@/components/FeatureImportanceChart';
import { predictCropRisk, type FarmData, type PredictionResult } from '@/lib/prediction-engine';
import { Sprout, Cpu } from 'lucide-react';

const Index = () => {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (data: FarmData) => {
    setIsLoading(true);
    // Simulate processing delay
    setTimeout(() => {
      const prediction = predictCropRisk(data);
      setResult(prediction);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative h-[340px] overflow-hidden">
        <img src={heroImage} alt="Lush green farming landscape" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-hero opacity-80" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <div className="flex items-center gap-3 mb-3">
            <Sprout className="h-10 w-10 text-secondary" />
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">
              AgriSense AI
            </h1>
          </div>
          <p className="text-primary-foreground/80 max-w-xl text-lg font-body">
            Smart Farming Advisory & Crop Decision Support System
          </p>
          <div className="flex items-center gap-2 mt-4 text-primary-foreground/60 text-sm">
            <Cpu className="h-4 w-4" />
            <span>Offline-Ready • Seed: 42 • Rule-Based ML Engine</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8 -mt-8 relative z-20">
        <FarmInputForm onSubmit={handleSubmit} isLoading={isLoading} />

        {result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <RiskDashboard result={result} />

            <div className="grid gap-6 lg:grid-cols-2">
              <FeatureImportanceChart featureImportance={result.featureImportance} />
              <AdvisoryPanel advisories={result.advisories} />
            </div>
          </div>
        )}
      </main>

      <footer className="text-center py-6 text-sm text-muted-foreground border-t border-border">
        AgriSense AI — Hackathon Submission • Deterministic Seed: 42 • No Internet Required
      </footer>
    </div>
  );
};

export default Index;
