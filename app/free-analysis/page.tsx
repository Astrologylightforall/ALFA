'use client';

import { Clock, ShieldCheck } from 'lucide-react';
import LeadForm from '@/components/forms/LeadForm';
import HowItWorks from '@/components/sections/HowItWorks';
import Disclaimer from '@/components/sections/Disclaimer';
import { WhatsAppLink, CallLink } from '@/components/ui/ContactLinks';
import { useTranslation } from '@/components/providers/LanguageProvider';

export default function FreeAnalysisPage() {
  const { language } = useTranslation();
  const hi = language === 'hi';
  return (
    <>
      <section className="relative min-h-[32vh] flex items-center justify-center text-center px-4 bg-primary-bg mt-[-6rem]">
        <div className="max-w-3xl mx-auto space-y-3 pt-28 pb-8">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            {hi ? 'निःशुल्क प्रारंभिक कुंडली विश्लेषण' : 'Free Initial Horoscope Analysis'}
          </h1>
          <p className="text-cream/70 text-sm md:text-base">
            {hi ? 'अपना जन्म विवरण भेजें, मंजुल जी आपकी कुंडली की पहली झलक साझा करेंगे।' : 'Share your birth details and Manjul ji will give you a first look at your chart.'}
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary-bg px-4 border-t border-border-accent relative z-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="glass-card rounded-2xl p-6 md:p-8 border border-gold-primary/20">
            <LeadForm variant="full" location="free_analysis_page" />
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <WhatsAppLink location="free_analysis_page" className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-full bg-[#25D366] text-white font-bold">
              {hi ? 'WhatsApp पर भेजें' : 'Send on WhatsApp instead'}
            </WhatsAppLink>
            <CallLink location="free_analysis_page" className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-full border-2 border-gold-primary text-gold-primary font-bold">
              {hi ? 'कॉल करें' : 'Call Now'}
            </CallLink>
          </div>
          <div className="flex flex-wrap gap-6 justify-center text-xs text-cream/60">
            <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-gold-primary" /> {hi ? 'आपका विवरण गोपनीय रहता है' : 'Your details stay private'}</span>
            <span className="flex items-center gap-2"><Clock size={16} className="text-gold-primary" /> {hi ? 'हम जल्द संपर्क करते हैं' : 'We contact you shortly'}</span>
          </div>
          <Disclaimer className="text-center" />
        </div>
      </section>
      <HowItWorks />
    </>
  );
}
