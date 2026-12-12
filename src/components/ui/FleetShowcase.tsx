import React from 'react';
import { Truck, Shield, Wrench, CheckCircle } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { useNavigation } from '../../context/NavigationContext';

export function FleetShowcase() {
  const { openDispatchModal } = useNavigation();

  const fleet = [
    {
      name: "Century 21-Ft Low-Approach Steel Rollbacks",
      category: "Passenger & Light Commercial",
      image: COMPANY.images.heroNightFlatbed,
      specs: [
        "21-foot hydraulic rollback deck with 12,000-lb payload",
        "Low-approach 4.5-degree angle with auxiliary Race Ramps",
        "Soft 8-point nylon lasso tie-downs (Zero metal-to-wheel contact)",
        "Extended crew-cab with seating for 2 passengers"
      ]
    },
    {
      name: "Peterbilt 50-Ton Heavy-Duty Rotator",
      category: "Commercial Class 7 & 8 Wrecker",
      image: COMPANY.images.heavyDutyRotator,
      specs: [
        "50-ton 360-degree continuous rotating crane boom",
        "Dual 50,000-lb planetary winches with 200ft wire rope",
        "Euro-style bus arms & underlift wheel forks for coach buses",
        "Tandem rear axles with active commercial air-supply braking"
      ]
    },
    {
      name: "Roadside Mobile Service & Rapid Battery Units",
      category: "Roadside Assistance Van",
      image: COMPANY.images.roadsideAssist,
      specs: [
        "4,000-amp commercial 12V/24V transient surge-protected jump packs",
        "Midtronics digital battery conductance & alternator analyzers",
        "Onboard 150 PSI pneumatic compressors for spare inflation",
        "Full non-marring lockout air wedges and surgical bypass tools"
      ]
    },
    {
      name: "Specialty Motorcycle & Low-Clearance Transporters",
      category: "Exotic & Motorcycle Care",
      image: COMPANY.images.motorcycleFlatbed,
      specs: [
        "Condor self-locking front wheel chocks for 2-wheel stability",
        "4-point soft nylon ratchet rigging to frame structural loops",
        "Zero suspension fork seal over-compression protocol",
        "$5,000,000 full on-hook cargo insurance protection"
      ]
    }
  ];

  return (
    <section className="py-16 bg-[#12151B] border-y border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              Commercial Fleet & Equipment Specs
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
              Engineered for Zero Damage
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              We own and maintain 34 specialized recovery vehicles, each equipped with commercial-grade rigging, GPS dispatch telemetry, and safety lighting.
            </p>
          </div>

          <button
            onClick={() => openDispatchModal()}
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-black font-extrabold uppercase font-display tracking-wider rounded text-sm shrink-0 self-start md:self-auto"
          >
            Request Fleet Dispatch
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {fleet.map((truck, idx) => (
            <div
              key={idx}
              className="bg-[#15181E] border border-neutral-800 rounded-lg overflow-hidden group hover:border-neutral-700 transition-colors"
            >
              <div className="relative aspect-video overflow-hidden bg-neutral-900">
                <img
                  src={truck.image}
                  alt={truck.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                    {truck.category}
                  </span>
                  <h3 className="text-lg font-display font-bold text-white tracking-wide">
                    {truck.name}
                  </h3>
                </div>
              </div>

              <div className="p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Vehicle Capabilities & Equipment:
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {truck.specs.map((spec, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
