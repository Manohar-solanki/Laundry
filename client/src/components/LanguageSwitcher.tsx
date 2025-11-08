import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
      className="font-medium"
      data-testid="button-language-toggle"
    >
      {language === 'en' ? 'हिंदी' : 'English'}
    </Button>
  );
}
