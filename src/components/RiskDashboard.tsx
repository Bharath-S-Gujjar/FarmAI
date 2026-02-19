import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { PredictionResult } from '@/lib/prediction-engine';
import { ShieldAlert, TrendingUp, Bug, Gauge } from 'lucide-react';

interface Props {
  result: PredictionResult;
}

export default function RiskDashboard({ result }: Props) {
  const riskColor = result.riskLevel === 'low' ? 'gradient-risk-low' : result.riskLevel === 'medium' ? 'gradient-risk-medium' : 'gradient-risk-high';
  const yieldColors: Record<string, string> = {
    excellent: 'bg-success text-success-foreground',
    good: 'bg-primary text-primary-foreground',
    average: 'bg-warning text-warning-foreground',
    poor: 'bg-danger text-danger-foreground',
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Risk Score */}
      <Card className="relative overflow-hidden">
        <div className={`absolute inset-0 opacity-10 ${riskColor}`} />
        <CardHeader className="pb-2 relative">
          <CardTitle className="text-sm font-body font-medium text-muted-foreground flex items-center gap-1.5">
            <ShieldAlert className="h-4 w-4" /> Risk Score
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="text-4xl font-display font-bold">{result.riskScore}%</div>
          <Badge variant="outline" className="mt-1 capitalize font-semibold">{result.riskLevel} Risk</Badge>
          <Progress value={result.riskScore} className="mt-3 h-2" />
        </CardContent>
      </Card>

      {/* Yield */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-body font-medium text-muted-foreground flex items-center gap-1.5">
            <TrendingUp className="h-4 w-4" /> Estimated Yield
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-display font-bold">{result.estimatedYield}<span className="text-lg font-body text-muted-foreground ml-1">t</span></div>
          <Badge className={`mt-1 capitalize ${yieldColors[result.yieldClass]}`}>{result.yieldClass}</Badge>
        </CardContent>
      </Card>

      {/* Disease Risks */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-body font-medium text-muted-foreground flex items-center gap-1.5">
            <Bug className="h-4 w-4" /> Disease Risks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-display font-bold">{result.diseaseRisk.length}</div>
          <div className="flex flex-wrap gap-1 mt-1">
            {result.diseaseRisk.length === 0 ? (
              <Badge variant="outline" className="text-success">None detected</Badge>
            ) : (
              result.diseaseRisk.map(d => <Badge key={d} variant="destructive" className="text-xs">{d}</Badge>)
            )}
          </div>
        </CardContent>
      </Card>

      {/* Confidence */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-body font-medium text-muted-foreground flex items-center gap-1.5">
            <Gauge className="h-4 w-4" /> Model Confidence
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-display font-bold">{result.confidenceScore}%</div>
          <p className="text-xs text-muted-foreground mt-1">Weighted ensemble score</p>
          <Progress value={result.confidenceScore} className="mt-3 h-2" />
        </CardContent>
      </Card>
    </div>
  );
}
