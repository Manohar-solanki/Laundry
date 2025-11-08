import { LanguageProvider } from '@/contexts/LanguageContext';
import LanguageSwitcher from '../LanguageSwitcher';

export default function LanguageSwitcherExample() {
  return (
    <LanguageProvider>
      <div className="p-4">
        <LanguageSwitcher />
      </div>
    </LanguageProvider>
  );
}
