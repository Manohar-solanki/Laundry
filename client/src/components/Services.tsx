import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Shirt, Wind, Star } from 'lucide-react';

const serviceIcons = {
  washFold: Sparkles,
  dryCleaning: Shirt,
  ironing: Wind,
  specialty: Star,
};

export default function Services() {
  const { language } = useLanguage();
  const t = translations[language].services;

  const services = [
    {
      key: 'washFold',
      icon: serviceIcons.washFold,
      title: t.washFold.title,
      description: t.washFold.description,
    },
    {
      key: 'dryCleaning',
      icon: serviceIcons.dryCleaning,
      title: t.dryCleaning.title,
      description: t.dryCleaning.description,
    },
    {
      key: 'ironing',
      icon: serviceIcons.ironing,
      title: t.ironing.title,
      description: t.ironing.description,
    },
    {
      key: 'specialty',
      icon: serviceIcons.specialty,
      title: t.specialty.title,
      description: t.specialty.description,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background" id="services">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 
            className={`text-3xl md:text-4xl font-semibold mb-4 ${language === 'hi' ? 'leading-relaxed' : ''}`}
            data-testid="text-services-title"
          >
            {t.title}
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-services-subtitle">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card 
                key={service.key}
                className="hover-elevate"
                data-testid={`card-service-${service.key}`}
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className={`text-xl ${language === 'hi' ? 'leading-relaxed' : ''}`}>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
