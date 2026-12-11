'use client';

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
      <section className="border-b border-border-accent bg-primary-bg py-14 md:py-20">
        <div className="wrap max-w-3xl">
          <p className="eyebrow">{hi ? 'निःशुल्क' : 'Free'}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white md:text-5xl">{hi ? 'निःशुल्क प्रारंभिक कुंडली विश्लेषण' : 'Free initial horoscope analysis'}</h1>
          <p className="lead mt-4">{hi ? 'अपना जन्म विवरण भेजें, मंजुल जी आपकी कुंडली की पहली झलक साझा करेंगे।' : 'Share your birth details and Manjul ji will give you a first look at your chart.'}</p>
          <div className="card mt-8 p-6 md:p-8"><LeadForm variant="full" location="free_analysis_page" /></div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink location="free_analysis_page" className="btn btn-wa">{hi ? 'WhatsApp पर भेजें' : 'Send on WhatsApp instead'}</WhatsAppLink>
            <CallLink location="free_analysis_page" className="btn btn-line">{hi ? 'कॉल करें' : 'Call'}</CallLink>
          </div>
          <Disclaimer className="mt-8" />
        </div>
      </section>
      <HowItWorks />
    </>
  );
}
