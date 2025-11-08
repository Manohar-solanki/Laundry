import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { Calendar, Truck, Sparkles, Package } from 'lucide-react';

const stepIcons = [Calendar, Truck, Sparkles, Package];

export default function HowItWorks() {
  const { language } = useLanguage();
  const t = translations[language].howItWorks;

  const steps = [
    {
      key: 'step1',
      title: t.step1.title,
      description: t.step1.description,
    },
    {
      key: 'step2',
      title: t.step2.title,
      description: t.step2.description,
    },
    {
      key: 'step3',
      title: t.step3.title,
      description: t.step3.description,
    },
    {
      key: 'step4',
      title: t.step4.title,
      description: t.step4.description,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 
            className={`text-3xl md:text-4xl font-semibold mb-4 ${language === 'hi' ? 'leading-relaxed' : ''}`}
            data-testid="text-howitworks-title"
          >
            {t.title}
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-howitworks-subtitle">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = stepIcons[index];
            return (
              <div 
                key={step.key}
                className="text-center"
                data-testid={`step-${step.key}`}
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 -z-10 text-6xl font-bold text-muted/20">
                    {index + 1}
                  </div>
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${language === 'hi' ? 'leading-relaxed' : ''}`}>
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
