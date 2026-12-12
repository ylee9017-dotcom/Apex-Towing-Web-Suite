import React from 'react';
import { Clock, ShieldCheck, Truck, Star } from 'lucide-react';
import { COMPANY } from '../../data/company';

export function TrustStrip() {
  return (
    <div className="bg-[#12151B] border-y border-neutral-800 py-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-1.5 text-amber-400 font-display font-extrabold text-2xl sm:text-3xl tabular-nums">
            <Clock className="w-5 h-5 shrink-0" />
            <span>18–25 MIN</span>
          </div>
          <div className="text-xs font-bold text-white uppercase tracking-wider">Average Arrival</div>
          <div className="text-[11px] text-slate-400">Live GPS Computer Dispatch</div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-center gap-1.5 text-amber-400 font-display font-extrabold text-2xl sm:text-3xl tabular-nums">
            <Truck className="w-5 h-5 shrink-0" />
            <span>34 TRUCKS</span>
          </div>
          <div className="text-xs font-bold text-white uppercase tracking-wider">Active Austin Fleet</div>
          <div className="text-[11px] text-slate-400">Flatbeds & 50-Ton Rotators</div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-center gap-1.5 text-amber-400 font-display font-extrabold text-2xl sm:text-3xl tabular-nums">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>$5,000,000</span>
          </div>
          <div className="text-xs font-bold text-white uppercase tracking-wider">Licensed & Insured</div>
          <div className="text-[11px] text-slate-400">{COMPANY.licenses.tdlr}</div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-center gap-1 text-amber-400 font-display font-extrabold text-2xl sm:text-3xl tabular-nums">
            <Star className="w-5 h-5 fill-amber-400 text-amber-400 shrink-0" />
            <span>4.9 / 5.0</span>
          </div>
          <div className="text-xs font-bold text-white uppercase tracking-wider">Verified Rating</div>
          <div className="text-[11px] text-slate-400">1,480+ Local Motorists</div>
        </div>
      </div>
    </div>
  );
}
