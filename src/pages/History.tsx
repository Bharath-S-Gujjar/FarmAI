import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { t } from '@/lib/i18n';
import { ArrowLeft, Trash2, History as HistoryIcon } from 'lucide-react';
import type { FarmData, PredictionResult } from '@/lib/prediction-engine';

interface HistoryEntry {
  id: string;
  farm_data: FarmData;
  prediction_result: PredictionResult;
  created_at: string;
}

export default function History() {
  const { user, language } = useAuth();
  const navigate = useNavigate();
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/auth'); return; }
    fetchHistory();
  }, [user]);

  async function fetchHistory() {
    const { data } = await supabase
      .from('prediction_history')
      .select('*')
      .order('created_at', { ascending: false });
    setEntries((data as unknown as HistoryEntry[]) || []);
    setLoading(false);
  }

  async function deleteEntry(id: string) {
    await supabase.from('prediction_history').delete().eq('id', id);
    setEntries(prev => prev.filter(e => e.id !== id));
  }

  const riskBadge = (level: string) => {
    const colors: Record<string, string> = {
      low: 'bg-success text-success-foreground',
      medium: 'bg-warning text-warning-foreground',
      high: 'bg-danger text-danger-foreground',
    };
    const labels: Record<string, string> = {
      low: t('lowRisk', language),
      medium: t('mediumRisk', language),
      high: t('highRisk', language),
    };
    return <Badge className={colors[level]}>{labels[level]}</Badge>;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <HistoryIcon className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-display font-bold">{t('predictionHistory', language)}</h1>
        </div>

        <Card>
          <CardContent className="p-0">
            {loading ? (
              <div className="p-8 text-center text-muted-foreground">Loading...</div>
            ) : entries.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">{t('noHistory', language)}</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('date', language)}</TableHead>
                    <TableHead>{t('crop', language)}</TableHead>
                    <TableHead>{t('risk', language)}</TableHead>
                    <TableHead>{t('yield', language)}</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entries.map(entry => (
                    <TableRow key={entry.id}>
                      <TableCell className="text-sm">
                        {new Date(entry.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="capitalize">
                        {t(entry.farm_data.cropType as any, language)}
                      </TableCell>
                      <TableCell>{riskBadge(entry.prediction_result.riskLevel)}</TableCell>
                      <TableCell>{entry.prediction_result.estimatedYield}t</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => deleteEntry(entry.id)}>
                          <Trash2 className="h-4 w-4 text-danger" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
