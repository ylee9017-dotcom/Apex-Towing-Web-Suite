import React from 'react';
import { Phone, ArrowRight, CheckCircle2, Clock, ShieldCheck, AlertTriangle, ChevronRight, Wrench, Navigation } from 'lucide-react';
import { COMPANY } from '../data/company';
import { ServiceData, getServiceBySlug, SERVICES } from '../data/services';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { CostEstimator } from '../components/dispatch/CostEstimator';
import { Link, useNavigation } from '../context/NavigationContext';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug) || SERVICES[0];
  const { openDispatchModal, openSafetyModal } = useNavigation();

  const relatedServices = service.relatedServiceSlugs
    .map((rSlug) => getServiceBySlug(rSlug))
    .filter((s): s is ServiceData => s !== undefined);

  // Service Schema JSON-LD
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.shortDesc,
    "provider": {
      "@type": "AutomotiveBusiness",
      "name": COMPANY.name,
      "telephone": COMPANY.phone,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": COMPANY.hqAddress.street,
        "addressLocality": COMPANY.hqAddress.city,
        "addressRegion": COMPANY.hqAddress.state,
        "postalCode": COMPANY.hqAddress.zip
      }
    },
    "areaServed": "Austin, TX Metro",
    "hoursAvailable": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  };

  return (
    <>
      <SEOHead
        title={`${service.title} Austin TX | 24/7 Fast Dispatch | (512) 890-8690`}
        description={`${service.shortDesc} 18-minute arrival in Austin, Round Rock & surrounding areas. TDLR licensed & $5M insured. Call (512) 890-8690.`}
        canonicalPath={`/services/${service.slug}`}
        customSchema={serviceSchema}
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: 'Services', href: '/services' },
              { label: service.title }
            ]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-[#0D0F12] border-b border-neutral-800 py-12 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 7 cols: Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-300">
                <span className="text-amber-400 uppercase tracking-wider font-bold">24/7 Austin Dispatch</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span className="text-white">ETA: {service.whatToExpect.eta}</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span className="text-emerald-400 font-mono">TDLR #00649214VS</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight uppercase leading-none">
                {service.h1}
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {service.shortDesc}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="py-3.5 px-6 bg-red-600 hover:bg-red-500 text-white rounded font-display font-extrabold text-xl tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
                >
                  <Phone className="w-5 h-5 shrink-0" />
                  <span>Call {COMPANY.phone}</span>
                </a>

                <button
                  onClick={() => openDispatchModal(service.title)}
                  className="py-3.5 px-6 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-black text-base tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
                >
                  <Navigation className="w-5 h-5 shrink-0" />
                  <span>Request Online · GPS Dispatch</span>
                </button>
              </div>

              {/* Rate & Insurance Strip */}
              <div className="pt-3 border-t border-neutral-800 text-xs text-slate-400 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>Standard Rate: <strong className="text-amber-400 font-mono">{service.priceRange}</strong></span>
                <span aria-hidden="true" className="text-neutral-700">·</span>
                <span>$5,000,000 Insured</span>
                <span aria-hidden="true" className="text-neutral-700">·</span>
                <button onClick={openSafetyModal} className="text-amber-400 hover:underline">
                  Roadside Safety Checklist
                </button>
              </div>
            </div>

            {/* Right 5 cols: Image with Scrim */}
            <div className="lg:col-span-5">
              <div className="relative rounded-lg overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-900 aspect-[4/3] group">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-1">
                    Austin Fast Response
                  </div>
                  <div className="text-white font-display font-bold text-lg">
                    {service.title}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Main Content: 150-300 Word In-Depth Editorial Overview */}
      <section className="py-16 bg-[#12151B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="space-y-6">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider">
              Comprehensive Service Overview
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight uppercase">
              Professional Roadside Care You Can Trust
            </h2>
            <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
              {service.intro.split('\n\n').map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* When You Need This (Triggers) */}
      <section className="py-16 bg-[#0D0F12] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
              Common Breakdown Scenarios
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight uppercase">
              When You Need This Service
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.whenYouNeedThis.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#15181E] border border-neutral-800 rounded-lg p-5 flex items-start gap-3 hover:border-neutral-700 transition-colors"
              >
                <div className="w-6 h-6 rounded bg-amber-400/10 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  ✓
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-snug">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-[#12151B] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
              Step-by-Step Execution
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight uppercase">
              How Our Process Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.map((step, idx) => (
              <div key={idx} className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 relative">
                <span className="font-display font-black text-2xl text-amber-400 block mb-3">
                  0{idx + 1}
                </span>
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What To Expect: ETA, Pricing Factors, Equipment */}
      <section className="py-16 bg-[#0D0F12] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Box 1: ETA */}
            <div className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Clock className="w-4 h-4" />
                <span>Response Time & ETA</span>
              </div>
              <div className="font-display font-extrabold text-2xl text-white">
                {service.whatToExpect.eta}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Staged across major Austin corridors including I-35, MoPac, US-183, and TX-130 for minimal wait times.
              </p>
            </div>

            {/* Box 2: Pricing Factors */}
            <div className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Pricing Factors</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {service.whatToExpect.pricingFactors.map((pf, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 shrink-0 font-bold">•</span>
                    <span>{pf}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Box 3: Equipment Used */}
            <div className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Wrench className="w-4 h-4" />
                <span>Equipment Deployed</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {service.whatToExpect.equipmentUsed.map((eq, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 shrink-0 font-bold">•</span>
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Tips While Waiting */}
      <section className="py-12 bg-amber-950/20 border-y border-amber-500/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            <span>Safety Instructions While Waiting for Dispatch</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-white uppercase">
            Stay Safe on the Roadside
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
            {service.safetyTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-400 font-bold shrink-0">›</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 to 6 Page-Specific FAQs */}
      <section className="py-16 bg-[#0D0F12]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
              Common Inquiries
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight uppercase">
              {service.title} FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="bg-[#15181E] border border-neutral-800 rounded-lg p-5">
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services Links */}
      {relatedServices.length > 0 && (
        <section className="py-16 bg-[#12151B] border-t border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-bold text-white uppercase tracking-tight">
                Related Roadside Services
              </h2>
              <Link href="/services" className="text-xs font-bold text-amber-400 hover:underline">
                View All Services →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/services/${rel.slug}`}
                  className="bg-[#15181E] border border-neutral-800 rounded-lg p-4 hover:border-amber-400/50 transition-colors group block"
                >
                  <h3 className="font-display font-bold text-base text-white group-hover:text-amber-400 transition-colors mb-1">
                    {rel.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {rel.shortDesc}
                  </p>
                  <div className="mt-3 text-xs text-amber-400 font-semibold flex items-center gap-1">
                    <span>Learn More</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Dispatch CTA */}
      <section className="py-16 bg-[#090B0E] border-t border-neutral-800 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <h2 className="text-3xl font-display font-black text-white tracking-tight uppercase">
            Need {service.title} in Austin Right Now?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Our certified operators are staged on Austin highways and arterial corridors 24 hours a day, 7 days a week.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="py-3.5 px-8 bg-red-600 hover:bg-red-500 text-white rounded font-display font-bold text-xl uppercase flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call (512) 890-8690</span>
            </a>

            <button
              onClick={() => openDispatchModal(service.title)}
              className="py-3.5 px-8 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-bold text-base uppercase"
            >
              Request Online Dispatch
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

// Page wrappers for Pages 4-12
export const EmergencyTowingPage = () => <ServiceDetailPage slug="emergency-towing" />;
export const JumpStartPage = () => <ServiceDetailPage slug="jump-start" />;
export const FlatTirePage = () => <ServiceDetailPage slug="flat-tire" />;
export const LockoutPage = () => <ServiceDetailPage slug="lockout" />;
export const FuelDeliveryPage = () => <ServiceDetailPage slug="fuel-delivery" />;
export const WinchRecoveryPage = () => <ServiceDetailPage slug="winch-recovery" />;
export const HeavyDutyPage = () => <ServiceDetailPage slug="heavy-duty" />;
export const MotorcyclePage = () => <ServiceDetailPage slug="motorcycle-specialty" />;
export const LongDistancePage = () => <ServiceDetailPage slug="long-distance" />;
