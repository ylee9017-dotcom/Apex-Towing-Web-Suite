import React from 'react';
import { ShieldCheck, Award, Users, Heart, Phone, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { COMPANY, TRUST_BADGES } from '../data/company';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { FleetShowcase } from '../components/ui/FleetShowcase';
import { Link, useNavigation } from '../context/NavigationContext';

export function AboutPage() {
  const { openDispatchModal } = useNavigation();

  return (
    <>
      <SEOHead
        title="About Us & Our Fleet | Apex Pro Towing Austin, TX"
        description="Learn about Apex Pro Towing: 18+ years serving Greater Austin, 34-truck modern fleet, TDLR licensed operators, and $5M insured emergency towing recovery."
        canonicalPath="/about"
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative bg-[#0D0F12] border-b border-neutral-800 py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              Serving Greater Austin Since 2008
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight uppercase leading-none mb-6">
              18 Years of Fast, Safe & Honest Roadside Recovery
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
              Founded in Austin with a single rollback flatbed and a commitment to zero-damage towing, Apex Pro Towing has grown into Central Texas&apos;s most trusted emergency roadside and heavy recovery fleet with 34 commercial trucks and an 18-minute average response time.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="py-3 px-6 bg-red-600 hover:bg-red-500 text-white rounded font-display font-bold text-lg tracking-wider uppercase flex items-center gap-2 shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>Call (512) 890-8690</span>
              </a>
              <button
                onClick={() => openDispatchModal()}
                className="py-3 px-6 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-bold text-base tracking-wider uppercase shadow-md"
              >
                Request Help Online
              </button>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Story & Origins */}
      <section className="py-20 bg-[#12151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <div className="text-amber-400 text-xs font-bold uppercase tracking-wider">
                Our Story & Mission
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
                Built on Integrity When Drivers Need It Most
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                In 2008, founder Dave Hendricks recognized that the towing industry in Austin had a major trust deficit: stranded drivers were subjected to multi-hour wait times, opaque pricing games, and damaged vehicle bumpers caused by outdated equipment. Dave set out to build an agency-grade towing operation rooted in certified training, modern hydraulic machinery, and transparent upfront rates.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Today, Apex Pro Towing operates 34 specialized units—from low-approach sports car flatbeds to a 50-ton Peterbilt rotator capable of righting overturned commercial tractor-trailers. Every driver on our team undergoes rigorous background screening, TDLR licensing, and continuing education in electrical vehicle (EV) safety and incident scene clearance.
              </p>

              <div className="pt-3 grid grid-cols-2 gap-4">
                <div className="bg-[#15181E] border border-neutral-800 p-4 rounded">
                  <div className="font-display font-black text-2xl text-amber-400">18+ YEARS</div>
                  <div className="text-xs text-slate-400 mt-1">Continuous Central Texas Dispatch</div>
                </div>
                <div className="bg-[#15181E] border border-neutral-800 p-4 rounded">
                  <div className="font-display font-black text-2xl text-amber-400">140,000+</div>
                  <div className="text-xs text-slate-400 mt-1">Safely Completed Dispatches</div>
                </div>
              </div>
            </div>

            <div className="relative rounded-lg overflow-hidden border border-neutral-800 shadow-2xl">
              <img
                src={COMPANY.images.fleetLineup}
                alt="Apex Pro commercial fleet depot at sunrise"
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300">
                <strong className="text-white block font-display text-base">Austin Dispatch Depot & Fleet Lineup</strong>
                34 fully equipped commercial flatbeds, heavy wreckers, and roadside diagnostic vans ready 24/7/365.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#0D0F12] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              Our Principles
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
              The Apex Standard of Service
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Four non-negotiable promises we make to every motorist who dials our dispatch number.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Guaranteed Upfront Rates",
                desc: "We quote your exact price before rolling a truck. No surprise mileage jumps, credit card processing surcharges, or night fees."
              },
              {
                title: "18-Minute Average Arrival",
                desc: "We stage our fleet dynamically across Austin, Round Rock, Buda, and Cedar Park to reach stranded motorists in record time."
              },
              {
                title: "Zero Damage Guarantee",
                desc: "Soft 8-point nylon wheel straps, low-angle flatbeds, and non-marring lockout wedges protect your car's suspension and paint."
              },
              {
                title: "Safety-First Incident Management",
                desc: "High-intensity amber warning strobes, traffic cones, and highway blocker protocols safeguard you and your passengers."
              }
            ].map((val, idx) => (
              <div key={idx} className="bg-[#15181E] border border-neutral-800 rounded-lg p-6">
                <div className="w-8 h-8 rounded bg-amber-400 text-black flex items-center justify-center font-bold text-sm mb-4">
                  0{idx + 1}
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">{val.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Showcase */}
      <FleetShowcase />

      {/* Certifications & Trust */}
      <section className="py-20 bg-[#090B0E] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              Industry Credentials
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
              Licensing, Insurance & Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#15181E] border border-neutral-800 p-6 rounded-lg">
              <ShieldCheck className="w-8 h-8 text-amber-400 mb-3" />
              <h3 className="font-display font-bold text-lg text-white mb-1">State & Federal Authority</h3>
              <ul className="text-xs text-slate-300 space-y-1.5 mt-3">
                <li>• {COMPANY.licenses.tdlr}</li>
                <li>• {COMPANY.licenses.usDot}</li>
                <li>• {COMPANY.licenses.mcNumber}</li>
                <li>• City of Austin Authorized Non-Consent Towing</li>
              </ul>
            </div>

            <div className="bg-[#15181E] border border-neutral-800 p-6 rounded-lg">
              <Award className="w-8 h-8 text-amber-400 mb-3" />
              <h3 className="font-display font-bold text-lg text-white mb-1">Operator Credentials</h3>
              <ul className="text-xs text-slate-300 space-y-1.5 mt-3">
                <li>• WreckMaster Certified Level 6/7 Master Incident Mgmt</li>
                <li>• TDLR Incident Management Licensed Operators</li>
                <li>• EV (Electric Vehicle) High-Voltage Towing Certified</li>
                <li>• Annual Background Checks & Random Drug Screening</li>
              </ul>
            </div>

            <div className="bg-[#15181E] border border-neutral-800 p-6 rounded-lg">
              <Heart className="w-8 h-8 text-amber-400 mb-3" />
              <h3 className="font-display font-bold text-lg text-white mb-1">Community Involvement</h3>
              <ul className="text-xs text-slate-300 space-y-1.5 mt-3">
                <li>• Austin Highway Beautification Partner</li>
                <li>• Free battery diagnostics for senior citizens during heatwaves</li>
                <li>• Sponsor of Austin Community College Auto Tech apprentices</li>
                <li>• Partner in TxDOT Move Over Law highway safety advocacy</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-16 bg-[#12151B] border-t border-neutral-800 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <h2 className="text-3xl font-display font-black text-white tracking-tight uppercase">
            Need Roadside Help Right Now?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Our dispatch coordinators and certified drivers are ready across Greater Austin 24/7.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="py-3 px-6 bg-red-600 hover:bg-red-500 text-white rounded font-display font-bold text-lg"
            >
              Call (512) 890-8690
            </a>
            <button
              onClick={() => openDispatchModal()}
              className="py-3 px-6 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-bold text-sm uppercase tracking-wider"
            >
              Request Online
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
