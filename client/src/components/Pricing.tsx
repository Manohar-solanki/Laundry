import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Pricing() {
  const { language } = useLanguage();
  const t = translations[language].pricing;

  const pricingItems = [
    {
      key: 'washFold',
      title: t.washFold,
      price: '₹60',
      description: t.washFoldDesc,
    },
    {
      key: 'dryCleaning',
      title: t.dryCleaning,
      price: '₹150',
      description: t.dryCleaningDesc,
    },
    {
      key: 'ironing',
      title: t.ironing,
      price: '₹20',
      description: t.ironingDesc,
    },
    {
      key: 'specialty',
      title: t.specialty,
      price: '₹300',
      description: t.specialtyDesc,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/30" id="pricing">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 
            className={`text-3xl md:text-4xl font-semibold mb-4 ${language === 'hi' ? 'leading-relaxed' : ''}`}
            data-testid="text-pricing-title"
          >
            {t.title}
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-pricing-subtitle">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {pricingItems.map((item) => (
            <Card 
              key={item.key}
              className="hover-elevate"
              data-testid={`card-pricing-${item.key}`}
            >
              <CardHeader>
                <CardTitle className={`text-lg ${language === 'hi' ? 'leading-relaxed' : ''}`}>
                  {item.title}
                </CardTitle>
                <CardDescription className="leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary" data-testid={`text-price-${item.key}`}>
                  {item.price}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
