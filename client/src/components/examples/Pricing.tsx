import { LanguageProvider } from '@/contexts/LanguageContext';
import Pricing from '../Pricing';

export default function PricingExample() {
  return (
    <LanguageProvider>
      <Pricing />
    </LanguageProvider>
  );
}
