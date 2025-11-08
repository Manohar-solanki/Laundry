import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MessageCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function BookingForm() {
  const { language } = useLanguage();
  const t = translations[language].booking;
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    date: '',
    time: '',
    service: '',
    instructions: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    
    toast({
      title: t.success,
      duration: 5000,
    });

    setFormData({
      name: '',
      phone: '',
      address: '',
      date: '',
      time: '',
      service: '',
      instructions: '',
    });
  };

  const handleWhatsApp = () => {
    const phoneNumber = '82338 53727';
    const message = encodeURIComponent(language === 'en' 
      ? 'Hi! I would like to schedule a laundry pickup.' 
      : 'नमस्ते! मैं लॉन्ड्री पिकअप शेड्यूल करना चाहूंगा।'
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30" id="booking">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 
            className={`text-3xl md:text-4xl font-semibold mb-4 ${language === 'hi' ? 'leading-relaxed' : ''}`}
            data-testid="text-booking-title"
          >
            {t.title}
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-booking-subtitle">
            {t.subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">{t.name}</Label>
            <Input
              id="name"
              placeholder={t.namePlaceholder}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              data-testid="input-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">{t.phone}</Label>
            <Input
              id="phone"
              type="tel"
              placeholder={t.phonePlaceholder}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              data-testid="input-phone"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">{t.address}</Label>
            <Textarea
              id="address"
              placeholder={t.addressPlaceholder}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
              rows={3}
              data-testid="input-address"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="date">{t.date}</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                data-testid="input-date"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">{t.time}</Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                required
                data-testid="input-time"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service">{t.service}</Label>
            <Select
              value={formData.service}
              onValueChange={(value) => setFormData({ ...formData, service: value })}
              required
            >
              <SelectTrigger id="service" data-testid="select-service">
                <SelectValue placeholder={t.selectService} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="wash-fold">
                  {language === 'en' ? 'Wash & Fold' : 'वॉश एंड फोल्ड'}
                </SelectItem>
                <SelectItem value="dry-cleaning">
                  {language === 'en' ? 'Dry Cleaning' : 'ड्राई क्लीनिंग'}
                </SelectItem>
                <SelectItem value="ironing">
                  {language === 'en' ? 'Ironing' : 'इस्त्री'}
                </SelectItem>
                <SelectItem value="specialty">
                  {language === 'en' ? 'Specialty Care' : 'विशेष देखभाल'}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="instructions">{t.instructions}</Label>
            <Textarea
              id="instructions"
              placeholder={t.instructionsPlaceholder}
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              rows={3}
              data-testid="input-instructions"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              type="submit" 
              className="flex-1"
              data-testid="button-submit-booking"
            >
              {t.submit}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleWhatsApp}
              className="flex-1"
              data-testid="button-whatsapp"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              {t.whatsapp}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
