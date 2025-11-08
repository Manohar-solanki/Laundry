import { LanguageProvider } from '@/contexts/LanguageContext';
import WhatsAppFloat from '../WhatsAppFloat';

export default function WhatsAppFloatExample() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <WhatsAppFloat />
      </div>
    </LanguageProvider>
  );
}
