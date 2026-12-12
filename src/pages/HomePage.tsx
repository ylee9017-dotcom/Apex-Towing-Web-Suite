import React from 'react';
import { Phone, ArrowRight, ShieldCheck, Clock, MapPin, Star, AlertTriangle, CheckCircle, Navigation, ChevronRight } from 'lucide-react';
import { COMPANY, TRUST_BADGES } from '../data/company';
import { SERVICES } from '../data/services';
import { LOCATIONS } from '../data/locations';
import { REVIEWS } from '../data/reviews';
import { FAQ_CATEGORIES } from '../data/faqs';
import { SEOHead } from '../components/layout/SEOHead';
import { TrustStrip } from '../components/ui/TrustStrip';
import { ProcessSteps } from '../components/ui/ProcessSteps';
import { FleetShowcase } from '../components/ui/FleetShowcase';
import { CostEstimator } from '../components/dispatch/CostEstimator';
import { Link, useNavigation } from '../context/NavigationContext';

export function HomePage() {
  const { openDispatchModal, openSafetyModal } = useNavigation();

  return (
    <>
      <SEOHead
        title="Apex Pro Towing & Roadside Assistance | 24/7 Austin, TX"
        description="Fast 18-minute emergency flatbed towing, heavy-duty wrecker recovery, battery jump start, tire changes, and lockouts in Austin, TX. Call (512) 890-8690 24/7."
        canonicalPath="/"
      />

      {/* Hero Section */}
      <section className="relative bg-[#0D0F12] border-b border-neutral-800 overflow-hidden">
        {/* Full-bleed photography with dark high-contrast scrim overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={COMPANY.images.heroNightFlatbed}
            alt="Apex Pro flatbed tow truck loading stranded vehicle at night with amber beacon lights"
            className="w-full h-full object-cover object-center opacity-40 brightness-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F12] via-[#0D0F12]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="max-w-2xl">
            {/* Live Status Kicker - Clean unboxed text with typographic separators */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-300 mb-4">
              <span className="text-amber-400 font-bold tracking-wider uppercase whitespace-nowrap">Live 24/7 Dispatch</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span className="text-white whitespace-nowrap">Austin Metro</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span className="text-emerald-400 font-mono whitespace-nowrap tabular-nums">18 Min Avg Arrival</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight uppercase leading-[0.95] mb-6">
              Fast. Safe. <br />
              <span className="text-amber-400">On Our Way.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              When an unexpected breakdown or collision leaves you stranded on I-35, MoPac, or Austin streets, Apex Pro Towing delivers rapid 18-minute flatbed and roadside assistance. Zero damage guarantee, transparent upfront pricing, and TDLR-certified operators.
            </p>

            {/* Primary Action Zone */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="py-4 px-6 bg-red-600 hover:bg-red-500 text-white rounded font-display font-extrabold text-xl tracking-wider uppercase flex items-center justify-center gap-3 shadow-xl transition-transform active:scale-[0.99]"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span>Call (512) 890-8690</span>
              </a>

              <button
                onClick={() => openDispatchModal()}
                className="py-4 px-6 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-black text-lg tracking-wider uppercase flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-[0.99]"
              >
                <Navigation className="w-5 h-5 shrink-0" />
                <span>Request Help · Share GPS</span>
              </button>
            </div>

            {/* Trust Markers */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-slate-400 pt-2 border-t border-neutral-800">
              <span className="flex items-center gap-1.5 text-slate-200">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>TDLR #00649214VS</span>
              </span>
              <span aria-hidden="true" className="text-neutral-700">·</span>
              <span>$5,000,000 Insured</span>
              <span aria-hidden="true" className="text-neutral-700">·</span>
              <span>34 Fleet Trucks</span>
              <span aria-hidden="true" className="text-neutral-700">·</span>
              <button
                onClick={openSafetyModal}
                className="text-amber-400 hover:underline font-medium"
              >
                Breakdown Safety Checklist
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Global Trust Strip */}
      <TrustStrip />

      {/* Services Grid Section */}
      <section className="py-20 bg-[#0D0F12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                24/7 Austin Towing & Roadside Services
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
                Complete Roadside Solutions
              </h2>
              <p className="text-slate-400 text-sm mt-2 max-w-xl">
                From luxury low-clearance flatbed towing to rapid 12V/24V battery boosts and 50-ton commercial rotator recovery, our Austin fleet handles every roadside emergency.
              </p>
            </div>

            <Link
              href="/services"
              className="text-amber-400 hover:text-amber-300 font-bold text-sm flex items-center gap-1 self-start md:self-auto"
            >
              <span>Explore All 9 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.id}
                className="bg-[#15181E] border border-neutral-800 rounded-lg overflow-hidden flex flex-col justify-between hover:border-neutral-700 transition-colors group"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#15181E] via-transparent to-transparent" />
                  </div>

                  <div className="p-6">
                    {s.badge && (
                      <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-1">
                        {s.badge}
                      </div>
                    )}
                    <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {s.shortDesc}
                    </p>

                    <div className="text-[11px] font-mono text-amber-400 font-medium pb-2 border-b border-neutral-800 tabular-nums">
                      Rate: {s.priceRange}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-xs font-bold text-white hover:text-amber-400 transition-colors flex items-center gap-1"
                  >
                    <span>Service Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => openDispatchModal(s.title)}
                    className="px-3 py-1.5 bg-neutral-800 hover:bg-amber-400 hover:text-black text-slate-200 text-xs font-semibold rounded transition-colors"
                  >
                    Dispatch Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Steps Process Section */}
      <ProcessSteps />

      {/* Embedded Pricing Estimator Calculator */}
      <section className="py-20 bg-[#090B0E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              No Hidden Fees · Upfront Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
              Calculate Your Exact Rate
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Calculate your rate before dispatching. We provide upfront quotes with zero surprise fees or mileage markups.
            </p>
          </div>

          <CostEstimator />
        </div>
      </section>

      {/* Fleet & Equipment Showcase */}
      <FleetShowcase />

      {/* Service Areas Interactive Section */}
      <section className="py-20 bg-[#0D0F12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                Austin Metro Patrol Zones & Response Times
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
                Service Areas & Live ETAs
              </h2>
              <p className="text-slate-400 text-sm mt-2 max-w-xl">
                Strategically positioned response units stationed throughout Travis, Williamson, and Hays counties along major Texas thoroughfares.
              </p>
            </div>

            <Link
              href="/locations"
              className="text-amber-400 hover:text-amber-300 font-bold text-sm flex items-center gap-1 self-start md:self-auto"
            >
              <span>View All Regional Coverage</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="bg-[#15181E] border border-neutral-800 rounded-lg p-5 hover:border-amber-400/50 transition-colors group block"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-neutral-400">{loc.county}</span>
                  <span className="text-xs font-bold text-amber-400 font-mono tabular-nums">
                    {loc.avgEta}
                  </span>
                </div>
                <h3 className="text-lg font-display font-bold text-white group-hover:text-amber-400 transition-colors">
                  {loc.name}
                </h3>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  {loc.coverageDetails}
                </p>
                <div className="mt-3 text-xs text-amber-400 font-semibold flex items-center gap-1">
                  <span>View Local Dispatch Details</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-20 bg-[#12151B] border-y border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <span className="text-xs font-bold text-white ml-2">4.9 Out of 5.0 Rating (1,480+ Reviews)</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
                Trusted by Austin Drivers
              </h2>
              <p className="text-slate-400 text-sm mt-2 max-w-xl">
                Read real feedback from stranded motorists, high-performance car owners, and commercial fleet managers.
              </p>
            </div>

            <Link
              href="/reviews"
              className="text-amber-400 hover:text-amber-300 font-bold text-sm flex items-center gap-1 self-start md:self-auto"
            >
              <span>See All 1,480+ Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.slice(0, 3).map((rev) => (
              <div
                key={rev.id}
                className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-500">{rev.date}</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed italic mb-4">
                    &quot;{rev.content}&quot;
                  </p>
                </div>

                <div className="pt-3 border-t border-neutral-800 text-xs">
                  <div className="font-bold text-white">{rev.author}</div>
                  <div className="text-[11px] text-slate-400">{rev.vehicle} · {rev.city}</div>
                  <div className="text-[11px] text-amber-400/90 font-medium mt-0.5">{rev.serviceType}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial & Fleet Teaser */}
      <section className="py-20 bg-[#0D0F12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-[#15181E] to-[#1C2027] border border-neutral-800 rounded-xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                B2B Corporate Partnerships & Logistics Fleets
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
                Commercial Fleet & Property Accounts
              </h2>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                Keep your commercial delivery vans, box trucks, and Class 8 tractors rolling. Priority 24/7 dispatch SLAs, standardized Net 30 billing, dedicated account managers, and private property non-consent towing for HOA and commercial property managers.
              </p>
              <div className="flex flex-wrap gap-4 mt-6 text-xs text-slate-300 font-semibold">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-amber-400" />
                  <span>Guaranteed Dispatch Priority</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-amber-400" />
                  <span>Net 30 Invoicing</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-amber-400" />
                  <span>50-Ton Rotator Capabilities</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/commercial-fleet"
                className="py-3.5 px-6 bg-amber-400 hover:bg-amber-300 text-black font-extrabold uppercase font-display text-base tracking-wider rounded text-center transition-colors shadow-lg"
              >
                Set Up Fleet Account
              </Link>
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="py-3.5 px-6 bg-neutral-800 hover:bg-neutral-700 text-white font-semibold text-xs rounded text-center transition-colors"
              >
                Call Fleet Coordinator
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 bg-[#090B0E] border-t border-neutral-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              Common Roadside Questions
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Everything you need to know about Austin towing regulations, insurance claims, and arrival times.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_CATEGORIES[0].items.slice(0, 4).map((faq, idx) => (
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

          <div className="text-center mt-8">
            <Link
              href="/faq"
              className="text-amber-400 hover:underline font-bold text-sm inline-flex items-center gap-1"
            >
              <span>View All 24 Frequently Asked Questions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final Urgent CTA Strip */}
      <section className="py-16 bg-red-950/30 border-t border-red-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            <span>Need Immediate Roadside Dispatch?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight uppercase">
            We Are 18 Minutes Away
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Our certified operators are staged on Austin highways and arterial corridors 24 hours a day, 7 days a week.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="w-full sm:w-auto py-4 px-8 bg-red-600 hover:bg-red-500 text-white rounded font-display font-extrabold text-2xl tracking-wider uppercase flex items-center justify-center gap-3 shadow-xl transition-transform hover:scale-105"
            >
              <Phone className="w-6 h-6" />
              <span>{COMPANY.phone}</span>
            </a>

            <button
              onClick={() => openDispatchModal()}
              className="w-full sm:w-auto py-4 px-8 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-black text-xl tracking-wider uppercase flex items-center justify-center gap-2 shadow-xl transition-transform hover:scale-105"
            >
              <Navigation className="w-5 h-5" />
              <span>Request Help Online</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
