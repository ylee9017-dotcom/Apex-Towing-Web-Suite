import React from 'react';
import { ArrowRight, Phone, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SERVICES } from '../data/services';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { CostEstimator } from '../components/dispatch/CostEstimator';
import { Link, useNavigation } from '../context/NavigationContext';

export function ServicesHubPage() {
  const { openDispatchModal } = useNavigation();

  return (
    <>
      <SEOHead
        title="24/7 Towing & Roadside Services Directory | Austin, TX"
        description="Explore all 9 emergency towing & roadside services in Austin: flatbeds, battery jump starts, tire changes, car lockouts, fuel delivery, winch-outs & 50T rotators."
        canonicalPath="/services"
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Services Hub' }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="py-16 bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              Comprehensive 24/7 Roadside Fleet
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight uppercase leading-none mb-4">
              Towing & Roadside Assistance Services in Austin, TX
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              From roadside minor disablements (flat tires, dead batteries, lockouts, empty fuel) to complex heavy-duty semi-truck recovery and low-clearance exotic vehicle transport, Apex Pro Towing operates 34 specialized units available 24 hours a day, 7 days a week.
            </p>

            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>18–25 Min Arrival</span>
              </span>
              <span aria-hidden="true" className="text-neutral-700">·</span>
              <span className="flex items-center gap-1.5 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Zero Damage Guarantee</span>
              </span>
              <span aria-hidden="true" className="text-neutral-700">·</span>
              <span className="flex items-center gap-1.5 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Direct Insurance Invoicing</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Services Grid */}
      <section className="py-20 bg-[#12151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s, idx) => (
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
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400 mb-1 tabular-nums">
                      Service 0{idx + 1}
                    </div>
                    <h2 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                      {s.title}
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {s.shortDesc}
                    </p>

                    <div className="space-y-1.5 pt-3 border-t border-neutral-800 text-xs">
                      <div className="text-[11px] font-semibold text-slate-400">Typical Scenarios:</div>
                      {s.whenYouNeedThis.slice(0, 2).map((trig, tIdx) => (
                        <div key={tIdx} className="flex items-start gap-1.5 text-slate-300 text-[11px]">
                          <span className="text-amber-400 shrink-0 font-bold">•</span>
                          <span className="line-clamp-1">{trig}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-neutral-800 text-xs font-mono text-amber-400 font-semibold">
                      Standard Rate: {s.priceRange}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between gap-3">
                  <Link
                    href={`/services/${s.slug}`}
                    className="flex-1 py-2.5 px-3 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold rounded text-center transition-colors flex items-center justify-center gap-1"
                  >
                    <span>Full Service Page</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => openDispatchModal(s.title)}
                    className="py-2.5 px-4 bg-amber-400 hover:bg-amber-300 text-black text-xs font-extrabold uppercase rounded tracking-wider transition-colors"
                  >
                    Dispatch
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Pricing Estimator */}
      <section className="py-20 bg-[#0D0F12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-display font-black text-white tracking-tight uppercase">
              Instant Upfront Rate Calculator
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Select your vehicle class and loaded mileage for a guaranteed upfront estimate.
            </p>
          </div>
          <CostEstimator />
        </div>
      </section>
    </>
  );
}
