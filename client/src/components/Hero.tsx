import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';
import heroImage from '@assets/generated_images/Premium_laundry_service_hero_98ec191b.png';

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language].hero;

  const scrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 
          className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 ${language === 'hi' ? 'font-semibold leading-relaxed' : ''}`}
          data-testid="text-hero-title"
        >
          {t.title}
        </h1>
        <p 
          className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed"
          data-testid="text-hero-subtitle"
        >
          {t.subtitle}
        </p>
        
        <Button 
          size="lg"
          onClick={scrollToBooking}
          className="text-base md:text-lg px-8 py-6 rounded-lg"
          data-testid="button-schedule-pickup"
        >
          {t.cta}
        </Button>
        
        <div className="mt-8 flex justify-center">
          <Badge 
            variant="secondary"
            className="bg-white/20 text-white border-white/30 backdrop-blur-sm px-4 py-2 text-sm md:text-base"
            data-testid="badge-guarantee"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            {t.guarantee}
          </Badge>
        </div>
      </div>
    </section>
  );
}
