import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { PredictionResult } from '@/lib/prediction-engine';
import { t } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';
import { ShieldAlert, TrendingUp, Bug, Gauge } from 'lucide-react';

interface Props {
  result: PredictionResult;
}

export default function RiskDashboard({ result }: Props) {
  const { language } = useAuth();
  const riskColor = result.riskLevel === 'low' ? 'gradient-risk-low' : result.riskLevel === 'medium' ? 'gradient-risk-medium' : 'gradient-risk-high';
  const yieldColors: Record<string, string> = {
    excellent: 'bg-success text-success-foreground',
    good: 'bg-primary text-primary-foreground',
    average: 'bg-warning text-warning-foreground',
    poor: 'bg-danger text-danger-foreground',
  };

  const riskLabels: Record<string, string> = {
    low: t('lowRisk', language),
    medium: t('mediumRisk', language),
    high: t('highRisk', language),
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card className="relative overflow-hidden">
        <div className={`absolute inset-0 opacity-10 ${riskColor}`} />
        <CardHeader className="pb-2 relative">
          <CardTitle className="text-sm font-body font-medium text-muted-foreground flex items-center gap-1.5">
            <ShieldAlert className="h-4 w-4" /> {t('riskScore', language)}
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="text-4xl font-display font-bold">{result.riskScore}%</div>
          <Badge variant="outline" className="mt-1 capitalize font-semibold">{riskLabels[result.riskLevel]}</Badge>
          <Progress value={result.riskScore} className="mt-3 h-2" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-body font-medium text-muted-foreground flex items-center gap-1.5">
            <TrendingUp className="h-4 w-4" /> {t('estimatedYield', language)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-display font-bold">{result.estimatedYield}<span className="text-lg font-body text-muted-foreground ml-1">t</span></div>
          <Badge className={`mt-1 capitalize ${yieldColors[result.yieldClass]}`}>{t(result.yieldClass, language)}</Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-body font-medium text-muted-foreground flex items-center gap-1.5">
            <Bug className="h-4 w-4" /> {t('diseaseRisks', language)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-display font-bold">{result.diseaseRisk.length}</div>
          <div className="flex flex-wrap gap-1 mt-1">
            {result.diseaseRisk.length === 0 ? (
              <Badge variant="outline" className="text-success">{t('noneDetected', language)}</Badge>
            ) : (
              result.diseaseRisk.map(d => <Badge key={d} variant="destructive" className="text-xs">{d}</Badge>)
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-body font-medium text-muted-foreground flex items-center gap-1.5">
            <Gauge className="h-4 w-4" /> {t('modelConfidence', language)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-display font-bold">{result.confidenceScore}%</div>
          <p className="text-xs text-muted-foreground mt-1">{t('weightedScore', language)}</p>
          <Progress value={result.confidenceScore} className="mt-3 h-2" />
        </CardContent>
      </Card>
    </div>
  );
}
