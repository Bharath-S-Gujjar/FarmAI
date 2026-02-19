import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Advisory } from '@/lib/prediction-engine';
import { t, translateAdvisoryAction } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';
import { AlertTriangle, Info, AlertCircle, Droplets, Leaf, Bug, Sun, Shovel, Sparkles } from 'lucide-react';

interface Props {
  advisories: Advisory[];
}

const categoryIcon: Record<string, React.ReactNode> = {
  irrigation: <Droplets className="h-4 w-4" />,
  fertilizer: <Leaf className="h-4 w-4" />,
  pest: <Bug className="h-4 w-4" />,
  harvest: <Sun className="h-4 w-4" />,
  soil: <Shovel className="h-4 w-4" />,
  general: <Sparkles className="h-4 w-4" />,
};

const severityStyles: Record<string, string> = {
  info: 'border-l-primary bg-primary/5',
  warning: 'border-l-warning bg-warning/5',
  critical: 'border-l-danger bg-danger/5',
};

const severityIcon: Record<string, React.ReactNode> = {
  info: <Info className="h-4 w-4 text-primary" />,
  warning: <AlertTriangle className="h-4 w-4 text-warning" />,
  critical: <AlertCircle className="h-4 w-4 text-danger" />,
};

export default function AdvisoryPanel({ advisories }: Props) {
  const { language } = useAuth();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display text-xl flex items-center gap-2">
          {t('advisoryTitle', language)}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {advisories.map((a, i) => (
          <div key={i} className={`border-l-4 rounded-lg p-4 ${severityStyles[a.severity]}`}>
            <div className="flex items-center gap-2 mb-1">
              {severityIcon[a.severity]}
              {categoryIcon[a.category]}
              <span className="font-semibold text-sm">{a.title}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{a.description}</p>
            <div className="flex items-start gap-1.5">
              <span className="text-xs font-semibold text-primary mt-0.5">{t('action', language)}:</span>
              <p className="text-sm font-medium">{translateAdvisoryAction(a.action, language)}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
