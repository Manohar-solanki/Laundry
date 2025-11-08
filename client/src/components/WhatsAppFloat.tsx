import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

export default function WhatsAppFloat() {
  const { language } = useLanguage();

  const handleWhatsApp = () => {
    const phoneNumber = '919876543210';
    const message = encodeURIComponent(
      language === 'en' 
        ? 'Hi! I would like to schedule a laundry pickup.' 
        : 'नमस्ते! मैं लॉन्ड्री पिकअप शेड्यूल करना चाहूंगा।'
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <Button
      size="icon"
      onClick={handleWhatsApp}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-shadow bg-[#25D366] hover:bg-[#20BD5A] text-white border-2 border-white"
      data-testid="button-whatsapp-float"
      aria-label={language === 'en' ? 'Chat on WhatsApp' : 'व्हाट्सएप पर चैट करें'}
    >
      <SiWhatsapp className="h-7 w-7" />
    </Button>
  );
}
