import React, { useState } from 'react';
import { MapPin, Clock, Phone, ArrowRight, Shield, Search, ChevronRight } from 'lucide-react';
import { COMPANY } from '../data/company';
import { LOCATIONS, LocationData } from '../data/locations';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { Link, useNavigation } from '../context/NavigationContext';

export function ServiceAreasHubPage() {
  const { openDispatchModal } = useNavigation();
  const [zipSearch, setZipSearch] = useState('');

  const filteredLocations = LOCATIONS.filter((loc) => {
    if (!zipSearch.trim()) return true;
    const term = zipSearch.toLowerCase();
    const matchesName = loc.name.toLowerCase().includes(term);
    const matchesZip = loc.zipCodes.some((z) => z.includes(term));
    const matchesCounty = loc.county.toLowerCase().includes(term);
    return matchesName || matchesZip || matchesCounty;
  });

  return (
    <>
      <SEOHead
        title="Austin Metro Service Areas & Roadside Response Times | Apex Pro"
        description="24/7 towing coverage across Austin, Round Rock, Cedar Park, Pflugerville, Georgetown, Buda, Kyle & Lakeway. View average response times by zip code."
        canonicalPath="/locations"
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Service Areas' }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="py-16 bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              Greater Austin Towing Coverage
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight uppercase leading-none mb-4">
              Austin Metro Service Areas & Live ETAs
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              Apex Pro Towing operates 34 recovery vehicles strategically staged across Travis, Williamson, and Hays counties. Discover live average arrival times, key highway patrol coverage, and covered zip codes across Central Texas.
            </p>

            {/* Quick Zip / City Search */}
            <div className="max-w-md relative">
              <Search className="w-5 h-5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={zipSearch}
                onChange={(e) => setZipSearch(e.target.value)}
                placeholder="Search city, county, or zip code (e.g. 78701, Round Rock)..."
                className="w-full bg-[#15181E] border border-neutral-700 rounded pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Interactive Map & Coverage Grid */}
      <section className="py-20 bg-[#12151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Column: Illustrated Map / Corridor Overview */}
            <div className="lg:w-1/3 space-y-6">
              <div className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <MapPin className="w-4 h-4" />
                  <span>Central Dispatch Operations</span>
                </div>
                <h2 className="text-xl font-display font-bold text-white uppercase">
                  Austin Metro Patrol Hub
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Headquartered at {COMPANY.hqAddress.full}, our computer-aided dispatch system constantly calculates real-time traffic speeds along I-35, MoPac, US-183, and TX-130 to route the closest available truck.
                </p>

                <div className="pt-2 border-t border-neutral-800 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Central Austin (I-35/MoPac):</span>
                    <strong className="text-amber-400 font-mono">15–20 Mins</strong>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>North (Round Rock / Georgetown):</span>
                    <strong className="text-amber-400 font-mono">18–24 Mins</strong>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>South (Buda / Kyle / Hays):</span>
                    <strong className="text-amber-400 font-mono">18–22 Mins</strong>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>West (Lakeway / Bee Cave):</span>
                    <strong className="text-amber-400 font-mono">22–28 Mins</strong>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    onClick={() => openDispatchModal()}
                    className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-black font-extrabold uppercase font-display text-sm tracking-wider rounded transition-colors"
                  >
                    Transmit Current Location
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: City Cards Grid */}
            <div className="lg:w-2/3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredLocations.map((loc) => (
                  <div
                    key={loc.slug}
                    className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 flex flex-col justify-between hover:border-neutral-700 transition-colors group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono text-neutral-400">{loc.county}</span>
                        <span className="text-xs font-bold text-emerald-400 font-mono tabular-nums">
                          ETA {loc.avgEta}
                        </span>
                      </div>

                      <h3 className="text-2xl font-display font-bold text-white group-hover:text-amber-400 transition-colors mb-2">
                        {loc.name}
                      </h3>

                      <p className="text-xs text-slate-400 leading-relaxed mb-4">
                        {loc.introCopy.slice(0, 140)}...
                      </p>

                      <div className="text-[11px] text-slate-500 font-mono">
                        Key Highways: {loc.keyHighways.slice(0, 3).join(', ')}
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-neutral-800 flex items-center justify-between">
                      <Link
                        href={`/locations/${loc.slug}`}
                        className="text-xs font-bold text-white hover:text-amber-400 transition-colors flex items-center gap-1"
                      >
                        <span>Local City Page</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>

                      <a
                        href={`tel:${COMPANY.phoneRaw}`}
                        className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1"
                      >
                        <Phone className="w-3 h-3" />
                        <span>Dispatch</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
