import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { LANGUAGES, type Language } from '@/lib/i18n';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useAuth();

  return (
    <div className="flex items-center gap-1.5">
      <Globe className="h-4 w-4 text-primary-foreground/70" />
      <Select value={language} onValueChange={v => setLanguage(v as Language)}>
        <SelectTrigger className="w-[110px] h-8 text-xs bg-transparent border-primary-foreground/20 text-primary-foreground">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {LANGUAGES.map(l => (
            <SelectItem key={l.code} value={l.code}>{l.nativeLabel}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
