import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-muted/50 py-12 md:py-16 overflow-hidden">
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233B4A72' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${language === 'hi' ? 'leading-relaxed' : ''}`}>
              {t.services}
            </h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>{language === 'en' ? 'Wash & Fold' : 'वॉश एंड फोल्ड'}</li>
              <li>{language === 'en' ? 'Dry Cleaning' : 'ड्राई क्लीनिंग'}</li>
              <li>{language === 'en' ? 'Ironing' : 'इस्त्री'}</li>
              <li>{language === 'en' ? 'Specialty Care' : 'विशेष देखभाल'}</li>
            </ul>
          </div>

          <div>
            <h3 className={`text-lg font-semibold mb-4 ${language === 'hi' ? 'leading-relaxed' : ''}`}>
              {t.contact}
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>hello@laundry.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{t.addressText}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={`text-lg font-semibold mb-4 ${language === 'hi' ? 'leading-relaxed' : ''}`}>
              {t.hours}
            </h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>{t.workingHours}</li>
              <li>{t.sunday}</li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-muted-foreground text-sm">
          <p>© {currentYear} Premium Laundry Service. {t.allRights}</p>
        </div>
      </div>
    </footer>
  );
}
