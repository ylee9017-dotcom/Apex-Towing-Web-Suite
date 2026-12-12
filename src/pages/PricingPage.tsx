import React from 'react';
import { ShieldCheck, DollarSign, CreditCard, FileCheck, CheckCircle2, Phone, AlertCircle } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { CostEstimator } from '../components/dispatch/CostEstimator';
import { Link, useNavigation } from '../context/NavigationContext';

export function PricingPage() {
  const { openDispatchModal } = useNavigation();

  return (
    <>
      <SEOHead
        title="Towing Pricing & Rates Austin TX | Transparent Upfront Calculator"
        description="Transparent towing rates in Austin: $75 base hookup + $4.50/mi. Jump starts $65, tire changes $70, lockouts $70. Zero hidden fees. Insurance reimbursed."
        canonicalPath="/pricing"
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Pricing & Transparent Rates' }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="py-16 bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-5">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider">
              No Gimmicks · Upfront Quotes
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight uppercase leading-none">
              Transparent Towing Rates & Guaranteed Quotes
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We despise hidden towing fees as much as you do. Unlike rogue operators who quote $50 on the phone and demand $350 when they arrive, Apex Pro Towing provides binding, all-inclusive upfront rates before our trucks roll.
            </p>

            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Zero Late-Night Surcharges</span>
              </span>
              <span aria-hidden="true" className="text-neutral-700">·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Zero Credit Card Processing Fees</span>
              </span>
              <span aria-hidden="true" className="text-neutral-700">·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>100% Insurance Reimbursable Invoices</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Interactive Calculator Section */}
      <section className="py-20 bg-[#12151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              Instant Online Estimator
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
              Calculate Your Exact Rate
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Select your vehicle class and mileage to generate an upfront line-item estimate.
            </p>
          </div>

          <CostEstimator />
        </div>
      </section>

      {/* Published Standard Price Table */}
      <section className="py-20 bg-[#0D0F12] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-display font-black text-white tracking-tight uppercase">
              Published Standard Rate Schedule
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Binding base rates for Greater Austin and surrounding counties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                service: "Standard Passenger Towing",
                rate: "$75 Hookup + $4.50/Mile",
                desc: "Sedans, compacts, coupes, and light passenger vehicles on 21-ft rollback flatbeds."
              },
              {
                service: "SUV / Truck Towing",
                rate: "$85 Hookup + $4.75/Mile",
                desc: "Full-size SUVs, minivans, and half-ton pickup trucks (F-150, Silverado, Ram)."
              },
              {
                service: "Exotic & Motorcycle Care",
                rate: "$95 Hookup + $5.00/Mile",
                desc: "Condor wheel-chocks, low-angle Race Ramps, and soft nylon harnesses."
              },
              {
                service: "Roadside Jump Start",
                rate: "$65 Flat Rate",
                desc: "Commercial 12V/24V surge-protected booster start + digital alternator testing."
              },
              {
                service: "Flat Tire Change",
                rate: "$70 Flat Rate",
                desc: "Mounting your spare tire, torquing lug nuts to spec, and tire pressure inflation."
              },
              {
                service: "Damage-Free Lockout",
                rate: "$70 Flat Rate",
                desc: "Gentle non-marring poly air wedge and surgical reach-tool lock actuation."
              },
              {
                service: "Emergency Fuel Delivery",
                rate: "$65 + Cost of Fuel",
                desc: "Delivering 2 to 3 gallons of fresh 87/93 gasoline or ultra-low sulfur diesel."
              },
              {
                service: "Winch-Out Recovery",
                rate: "$110 Base Extraction",
                desc: "Up to 50ft cable winch pull from roadside ditch, caliche mud, or sand runoff."
              },
              {
                service: "Commercial Heavy-Duty",
                rate: "Custom Tonnage Quote",
                desc: "Class 7 & 8 semi-tractors, buses, RV motorhomes, and 50-ton rotator service."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-1">
                    {item.service}
                  </h3>
                  <div className="font-display font-extrabold text-xl text-amber-400 mb-3 tabular-nums">
                    {item.rate}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-neutral-800">
                  <button
                    onClick={() => openDispatchModal(item.service)}
                    className="w-full py-2 bg-neutral-800 hover:bg-amber-400 hover:text-black text-slate-200 text-xs font-bold rounded transition-colors"
                  >
                    Dispatch for {item.service}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance & Payment Methods */}
      <section className="py-20 bg-[#12151B] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Payment Methods */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <CreditCard className="w-4 h-4" />
                <span>Accepted Payment Methods</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase">
                Convenient & Contactless Options
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                All Apex Pro Towing field operators carry mobile encrypted point-of-sale terminals. You can pay securely on the road shoulder via any major debit or credit card, Apple Pay, Google Pay, or cash.
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs text-slate-200 pt-2 font-semibold">
                <div className="bg-[#15181E] p-3 rounded border border-neutral-800">✓ Visa, Mastercard, Amex, Discover</div>
                <div className="bg-[#15181E] p-3 rounded border border-neutral-800">✓ Apple Pay & Google Pay (NFC)</div>
                <div className="bg-[#15181E] p-3 rounded border border-neutral-800">✓ Over-the-Phone Family Pay</div>
                <div className="bg-[#15181E] p-3 rounded border border-neutral-800">✓ Corporate Net 30 Invoicing</div>
              </div>
            </div>

            {/* Insurance Reimbursement */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <FileCheck className="w-4 h-4" />
                <span>Insurance Reimbursement Guide</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase">
                Hassle-Free Direct Reimbursement
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Over 85% of comprehensive auto insurance policies in Texas include roadside assistance or towing reimbursement riders. Immediate digital invoices are emailed or texted to you in PDF format containing all required adjuster fields (pickup GPS, destination, VIN, license, and TDLR permit).
              </p>
              <div className="bg-[#15181E] p-4 rounded border border-neutral-800 text-xs text-slate-400 space-y-1.5">
                <strong className="text-white block font-semibold">Accepted by All Major Carriers:</strong>
                <div>GEICO · Progressive · State Farm · USAA · Allstate · AAA Texas · Liberty Mutual · Nationwide</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
