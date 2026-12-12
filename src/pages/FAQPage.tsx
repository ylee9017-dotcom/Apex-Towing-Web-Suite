import React from 'react';
import { HelpCircle, Phone, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../data/company';
import { ALL_FAQS } from '../data/faqs';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { FAQAccordion } from '../components/ui/FAQAccordion';
import { Link, useNavigation } from '../context/NavigationContext';

export function FAQPage() {
  const { openDispatchModal } = useNavigation();

  // FAQPage Schema.org JSON-LD
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": ALL_FAQS.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <SEOHead
        title="Frequently Asked Questions (FAQ) | Towing Austin TX | Apex Pro"
        description="Find answers to common Austin towing questions: pricing rates, average response times, auto insurance reimbursement, AWD towing, and roadside safety rules."
        canonicalPath="/faq"
        customSchema={faqSchema}
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Frequently Asked Questions' }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="py-16 bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>24/7 Roadside Assistance Knowledge Base</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight uppercase leading-none">
              Frequently Asked Questions
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Have questions regarding towing costs in Austin, Texas laws, damage prevention for exotic vehicles, or submitting receipts to your insurance company? Browse all answers below or call our live dispatch line directly.
            </p>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Main Accordion Section */}
      <section className="py-20 bg-[#12151B]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <FAQAccordion />
        </div>
      </section>

      {/* Unanswered Question Box */}
      <section className="py-16 bg-[#0D0F12] border-t border-neutral-800 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight uppercase">
            Have a Specific Question Not Listed Here?
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto">
            Our live dispatch coordinators operate 24 hours a day, 7 days a week. Speak directly to a local Austin towing specialist right now.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="py-3 px-6 bg-red-600 hover:bg-red-500 text-white rounded font-display font-bold text-lg uppercase flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call (512) 890-8690</span>
            </a>
            <button
              onClick={() => openDispatchModal()}
              className="py-3 px-6 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-bold text-sm uppercase tracking-wider"
            >
              Request Online Help
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
