'use client';

import LeadForm from '@/components/forms/LeadForm';
import HowItWorks from '@/components/sections/HowItWorks';
import Disclaimer from '@/components/sections/Disclaimer';
import { WhatsAppLink, CallLink } from '@/components/ui/ContactLinks';

export default function FreeAnalysisPage() {
  return (
    <>
      <section className="border-b border-border-accent bg-primary-bg py-14 md:py-20">
        <div className="wrap max-w-3xl">
          <p className="eyebrow">{'Free'}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white md:text-5xl">{'Free initial horoscope analysis'}</h1>
          <p className="lead mt-4">{'Share your birth details and Manjul ji will give you a first look at your chart.'}</p>
          <div className="card mt-8 p-6 md:p-8"><LeadForm variant="full" location="free_analysis_page" /></div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink location="free_analysis_page" className="btn btn-wa">{'Send on WhatsApp instead'}</WhatsAppLink>
            <CallLink location="free_analysis_page" className="btn btn-line">{'Call'}</CallLink>
          </div>
          <Disclaimer className="mt-8" />
        </div>
      </section>
      <HowItWorks />
    </>
  );
}
