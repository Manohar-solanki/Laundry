import { LanguageProvider } from '@/contexts/LanguageContext';
import { Toaster } from '@/components/ui/toaster';
import BookingForm from '../BookingForm';

export default function BookingFormExample() {
  return (
    <LanguageProvider>
      <BookingForm />
      <Toaster />
    </LanguageProvider>
  );
}
