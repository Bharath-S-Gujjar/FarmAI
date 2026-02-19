import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { PredictionResult } from '@/lib/prediction-engine';
import { t } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';

interface Props {
  featureImportance: PredictionResult['featureImportance'];
}

const COLORS = [
  'hsl(152, 45%, 28%)',
  'hsl(152, 40%, 35%)',
  'hsl(38, 70%, 55%)',
  'hsl(38, 60%, 60%)',
  'hsl(40, 30%, 50%)',
  'hsl(40, 20%, 60%)',
];

export default function FeatureImportanceChart({ featureImportance }: Props) {
  const { language } = useAuth();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display text-xl flex items-center gap-2">
          {t('featureImportance', language)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={featureImportance} layout="vertical" margin={{ left: 20 }}>
            <XAxis type="number" domain={[0, 'auto']} tick={{ fontSize: 12 }} />
            <YAxis dataKey="feature" type="category" width={90} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v: number) => `${v}%`} />
            <Bar dataKey="importance" radius={[0, 6, 6, 0]}>
              {featureImportance.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
