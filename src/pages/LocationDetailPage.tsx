import React from 'react';
import { MapPin, Clock, Phone, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, Navigation } from 'lucide-react';
import { COMPANY } from '../data/company';
import { LocationData, getLocationBySlug, LOCATIONS } from '../data/locations';
import { SERVICES } from '../data/services';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { CostEstimator } from '../components/dispatch/CostEstimator';
import { Link, useNavigation } from '../context/NavigationContext';

export function LocationDetailPage({ slug = 'austin-tx' }: { slug?: string }) {
  const location = getLocationBySlug(slug) || LOCATIONS[0];
  const { openDispatchModal } = useNavigation();

  // Custom Local Business Schema with specific Geo Coordinates
  const localSchema = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "name": `${COMPANY.name} - ${location.name} Dispatch`,
    "description": location.metaDesc,
    "telephone": COMPANY.phone,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": location.name.split(',')[0],
      "addressRegion": "TX",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": location.coordinates.lat,
      "longitude": location.coordinates.lng
    },
    "areaServed": location.name,
    "openingHours": "Mo-Su 00:00-23:59"
  };

  return (
    <>
      <SEOHead
        title={location.metaTitle}
        description={location.metaDesc}
        canonicalPath={`/locations/${location.slug}`}
        customSchema={localSchema}
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: 'Service Areas', href: '/locations' },
              { label: location.name }
            ]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-[#0D0F12] border-b border-neutral-800 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-300">
              <span className="text-amber-400 font-bold uppercase tracking-wider">
                {location.county} Patrol Sector
              </span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span className="text-white">Live Average ETA: <strong className="text-emerald-400 font-mono">{location.avgEta}</strong></span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span className="text-slate-400">24/7 Priority Units</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight uppercase leading-none">
              {location.h1}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {location.introCopy}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="py-3.5 px-6 bg-red-600 hover:bg-red-500 text-white rounded font-display font-extrabold text-xl tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span>Call {COMPANY.phone}</span>
              </a>

              <button
                onClick={() => openDispatchModal(`Roadside Service - ${location.name}`)}
                className="py-3.5 px-6 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-black text-base tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
              >
                <Navigation className="w-5 h-5 shrink-0" />
                <span>Request {location.name} Dispatch</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Local Highways & Major Landmarks */}
      <section className="py-16 bg-[#12151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Highways Covered */}
            <div className="bg-[#15181E] border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                <MapPin className="w-4 h-4" />
                <span>Thoroughfare Coverage</span>
              </div>
              <h2 className="text-xl font-display font-bold text-white uppercase mb-4">
                Primary Highways & Expressways in {location.name}
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {location.keyHighways.map((hwy, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{hwy}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Landmarks & Service Hubs */}
            <div className="bg-[#15181E] border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                <MapPin className="w-4 h-4" />
                <span>Key Destinations</span>
              </div>
              <h2 className="text-xl font-display font-bold text-white uppercase mb-4">
                Prominent Landmarks & Districts Served
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {location.majorLandmarks.map((lm, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{lm}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Zip Code Directory & Embedded Sector Map Visual */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#15181E] border border-neutral-800 rounded-lg p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Zip Codes Serviced in {location.name}
                </h3>
                <p className="text-sm font-mono text-slate-200 leading-relaxed tabular-nums">
                  {location.zipCodes.join(' · ')}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-neutral-800 text-xs text-slate-400 flex flex-wrap items-center justify-between gap-2">
                <span>Coordinates: <strong className="font-mono text-slate-200">{location.coordinates.lat.toFixed(4)}° N, {Math.abs(location.coordinates.lng).toFixed(4)}° W</strong></span>
                <a
                  href={`https://maps.google.com/?q=${location.coordinates.lat},${location.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:underline font-semibold"
                >
                  Open Dispatch Zone in Google Maps ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#15181E] border border-neutral-800 rounded-lg p-6 flex flex-col justify-between hazard-stripes">
              <div className="bg-[#0D0F12]/90 border border-neutral-800 rounded p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-amber-400">Active Patrol Sector</span>
                  <span className="font-mono text-emerald-400 font-bold">24/7 Live</span>
                </div>
                <div className="font-display font-bold text-xl text-white uppercase">
                  {location.name} Dispatch Radius
                </div>
                <p className="text-xs text-slate-400">
                  {location.coverageDetails}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs border-t border-neutral-800">
                  <span className="text-slate-400">Average Response:</span>
                  <strong className="font-mono text-white tabular-nums">{location.avgEta}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available in this location */}
      <section className="py-16 bg-[#0D0F12] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight uppercase">
              24/7 Services Dispatched to {location.name}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Every unit dispatched to {location.name} is operated by a certified incident management driver.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.slice(0, 6).map((s) => (
              <div key={s.id} className="bg-[#15181E] border border-neutral-800 rounded p-4 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-base text-white mb-1">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {s.shortDesc}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-neutral-800 flex items-center justify-between text-xs">
                  <span className="font-mono text-amber-400 font-semibold">{s.priceRange.split(' ')[0]}</span>
                  <Link href={`/services/${s.slug}`} className="text-slate-300 hover:text-white font-medium">
                    Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local FAQs */}
      <section className="py-16 bg-[#12151B] border-t border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-2xl">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
              Local Dispatch Q&A
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight uppercase">
              Frequently Asked Questions in {location.name}
            </h2>
          </div>

          <div className="space-y-4">
            {location.localFaqs.map((faq, idx) => (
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

      {/* Nearby Regional Cities */}
      {location.nearbyCities.length > 0 && (
        <section className="py-16 bg-[#0D0F12] border-t border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl font-display font-bold text-white uppercase mb-6">
              Nearby Central Texas Communities Served
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {location.nearbyCities.map((nc) => (
                <Link
                  key={nc.slug}
                  href={`/locations/${nc.slug}`}
                  className="bg-[#15181E] border border-neutral-800 rounded p-4 hover:border-amber-400/50 transition-colors block"
                >
                  <div className="font-display font-bold text-base text-white">{nc.name}</div>
                  <div className="text-xs text-amber-400 font-mono mt-1">ETA: {nc.eta}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Dispatch CTA */}
      <section className="py-16 bg-red-950/20 border-t border-red-900/30 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <h2 className="text-3xl font-display font-black text-white tracking-tight uppercase">
            Stranded in {location.name}?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Our {location.name} response units are on duty right now. Average arrival is {location.avgEta}.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="py-3 px-6 bg-red-600 hover:bg-red-500 text-white rounded font-display font-bold text-lg uppercase"
            >
              Call (512) 890-8690
            </a>
            <button
              onClick={() => openDispatchModal(`Roadside Service - ${location.name}`)}
              className="py-3 px-6 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-bold text-sm uppercase tracking-wider"
            >
              Request Online Dispatch
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
