import { LanguageProvider } from '@/contexts/LanguageContext';
import FAQ from '../FAQ';

export default function FAQExample() {
  return (
    <LanguageProvider>
      <FAQ />
    </LanguageProvider>
  );
}
