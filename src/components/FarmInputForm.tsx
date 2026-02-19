import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { CROP_OPTIONS, SOIL_OPTIONS, IRRIGATION_OPTIONS, SEASON_OPTIONS, type FarmData } from '@/lib/prediction-engine';
import { t } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';
import { Leaf, Droplets, Thermometer, FlaskConical } from 'lucide-react';

interface Props {
  onSubmit: (data: FarmData) => void;
  isLoading: boolean;
}

export default function FarmInputForm({ onSubmit, isLoading }: Props) {
  const { language } = useAuth();
  const [form, setForm] = useState<FarmData>({
    cropType: 'rice',
    soilType: 'loamy',
    soilPH: 6.5,
    nitrogen: 60,
    phosphorus: 45,
    potassium: 50,
    temperature: 28,
    humidity: 65,
    rainfall: 180,
    farmArea: 5,
    irrigationType: 'rainfed',
    season: 'kharif',
  });

  const update = <K extends keyof FarmData>(key: K, val: FarmData[K]) =>
    setForm(p => ({ ...p, [key]: val }));

  return (
    <Card className="gradient-card border-border/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl font-display">
          <Leaf className="h-5 w-5 text-primary" />
          {t('farmData', language)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={e => { e.preventDefault(); onSubmit(form); }} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <Label>{t('cropType', language)}</Label>
            <Select value={form.cropType} onValueChange={v => update('cropType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {CROP_OPTIONS.map(c => <SelectItem key={c} value={c}>{t(c as any, language)}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>{t('soilType', language)}</Label>
            <Select value={form.soilType} onValueChange={v => update('soilType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {SOIL_OPTIONS.map(s => <SelectItem key={s} value={s}>{t(s as any, language)}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-1"><FlaskConical className="h-3.5 w-3.5" /> {t('soilPH', language)}: {form.soilPH}</Label>
            <Slider min={3} max={10} step={0.1} value={[form.soilPH]} onValueChange={v => update('soilPH', v[0])} />
          </div>

          <div className="space-y-2">
            <Label>{t('nitrogen', language)}: {form.nitrogen}</Label>
            <Slider min={0} max={150} step={5} value={[form.nitrogen]} onValueChange={v => update('nitrogen', v[0])} />
          </div>
          <div className="space-y-2">
            <Label>{t('phosphorus', language)}: {form.phosphorus}</Label>
            <Slider min={0} max={150} step={5} value={[form.phosphorus]} onValueChange={v => update('phosphorus', v[0])} />
          </div>
          <div className="space-y-2">
            <Label>{t('potassium', language)}: {form.potassium}</Label>
            <Slider min={0} max={150} step={5} value={[form.potassium]} onValueChange={v => update('potassium', v[0])} />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-1"><Thermometer className="h-3.5 w-3.5" /> {t('temperature', language)}: {form.temperature}</Label>
            <Slider min={0} max={50} step={1} value={[form.temperature]} onValueChange={v => update('temperature', v[0])} />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-1"><Droplets className="h-3.5 w-3.5" /> {t('humidity', language)}: {form.humidity}</Label>
            <Slider min={0} max={100} step={1} value={[form.humidity]} onValueChange={v => update('humidity', v[0])} />
          </div>
          <div className="space-y-2">
            <Label>{t('rainfall', language)}: {form.rainfall}</Label>
            <Slider min={0} max={500} step={10} value={[form.rainfall]} onValueChange={v => update('rainfall', v[0])} />
          </div>

          <div className="space-y-2">
            <Label>{t('farmArea', language)}</Label>
            <Input type="number" min={0.1} step={0.5} value={form.farmArea} onChange={e => update('farmArea', Number(e.target.value))} />
          </div>
          <div className="space-y-2">
            <Label>{t('irrigationType', language)}</Label>
            <Select value={form.irrigationType} onValueChange={v => update('irrigationType', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {IRRIGATION_OPTIONS.map(i => <SelectItem key={i} value={i}>{t(i as any, language)}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>{t('season', language)}</Label>
            <Select value={form.season} onValueChange={v => update('season', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {SEASON_OPTIONS.map(s => <SelectItem key={s} value={s}>{t(s as any, language)}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="sm:col-span-2 lg:col-span-3 pt-2">
            <Button type="submit" className="w-full text-base py-5 font-semibold" disabled={isLoading}>
              {isLoading ? t('analyzing', language) : t('runAnalysis', language)}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
