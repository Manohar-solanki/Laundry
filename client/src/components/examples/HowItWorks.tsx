import { LanguageProvider } from '@/contexts/LanguageContext';
import HowItWorks from '../HowItWorks';

export default function HowItWorksExample() {
  return (
    <LanguageProvider>
      <HowItWorks />
    </LanguageProvider>
  );
}
