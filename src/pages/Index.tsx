import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero-farm.jpg';
import FarmInputForm from '@/components/FarmInputForm';
import RiskDashboard from '@/components/RiskDashboard';
import AdvisoryPanel from '@/components/AdvisoryPanel';
import FeatureImportanceChart from '@/components/FeatureImportanceChart';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { predictCropRisk, type FarmData, type PredictionResult } from '@/lib/prediction-engine';
import { t } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Sprout, Cpu, LogIn, LogOut, History } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index = () => {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { user, language, displayName, signOut, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (data: FarmData) => {
    setIsLoading(true);
    setTimeout(async () => {
      const prediction = predictCropRisk(data);
      setResult(prediction);
      setIsLoading(false);

      // Save to history if logged in
      if (user) {
        await supabase.from('prediction_history').insert({
          user_id: user.id,
          farm_data: data as any,
          prediction_result: prediction as any,
        });
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative h-[340px] overflow-hidden">
        <img src={heroImage} alt="Lush green farming landscape" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-hero opacity-80" />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-3">
          <LanguageSwitcher />
          <div className="flex items-center gap-2">
            {!loading && (
              user ? (
                <>
                  <span className="text-primary-foreground/80 text-sm hidden sm:inline">{displayName}</span>
                  <Button variant="ghost" size="sm" onClick={() => navigate('/history')} className="text-primary-foreground/80 hover:text-primary-foreground">
                    <History className="h-4 w-4 mr-1" />{t('history', language)}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={signOut} className="text-primary-foreground/80 hover:text-primary-foreground">
                    <LogOut className="h-4 w-4 mr-1" />{t('logout', language)}
                  </Button>
                </>
              ) : (
                <Button variant="ghost" size="sm" onClick={() => navigate('/auth')} className="text-primary-foreground/80 hover:text-primary-foreground">
                  <LogIn className="h-4 w-4 mr-1" />{t('login', language)}
                </Button>
              )
            )}
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <div className="flex items-center gap-3 mb-3">
            <Sprout className="h-10 w-10 text-secondary" />
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">
              {t('appName', language)}
            </h1>
          </div>
          <p className="text-primary-foreground/80 max-w-xl text-lg font-body">
            {t('heroSubtitle', language)}
          </p>
          <div className="flex items-center gap-2 mt-4 text-primary-foreground/60 text-sm">
            <Cpu className="h-4 w-4" />
            <span>{t('heroMeta', language)}</span>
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
        {t('footerText', language)}
      </footer>
    </div>
  );
};

export default Index;
