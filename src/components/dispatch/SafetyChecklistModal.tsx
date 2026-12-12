import React from 'react';
import { X, AlertTriangle, ShieldCheck, Phone, Check } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { useNavigation } from '../../context/NavigationContext';

export function SafetyChecklistModal() {
  const { isSafetyModalOpen, closeSafetyModal, openDispatchModal } = useNavigation();

  if (!isSafetyModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="safety-modal-headline"
    >
      <div className="relative w-full max-w-lg bg-[#15181E] border border-amber-500/40 rounded-lg shadow-2xl overflow-hidden my-8">
        <div className="bg-[#1C2027] border-b border-neutral-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-400">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <h2 id="safety-modal-headline" className="font-display font-extrabold text-xl text-white tracking-wide uppercase">
              Highway Breakdown Safety Checklist
            </h2>
          </div>
          <button
            onClick={closeSafetyModal}
            className="text-slate-400 hover:text-white p-1 rounded hover:bg-neutral-800 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-sm">
          <div className="bg-red-950/40 border border-red-500/30 p-3.5 rounded text-xs text-red-200 leading-relaxed">
            <strong className="block text-sm text-red-100 font-bold mb-1">
              IMPORTANT: Secondary Collisions on Highway Shoulders Are Dangerous
            </strong>
            If you are stranded on I-35, MoPac, US-183 or any high-speed highway in Texas, follow these 5 immediate safety rules while our tow truck is on the way.
          </div>

          <div className="space-y-3.5">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                1
              </div>
              <div>
                <strong className="text-white block font-semibold">Turn on Emergency Hazard Flashers</strong>
                <p className="text-xs text-slate-400 mt-0.5">
                  Keep hazard lights flashing continuously. If nighttime or dusk, keep your running parking lights on so oncoming vehicles see your outline.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                2
              </div>
              <div>
                <strong className="text-white block font-semibold">Stay Inside Your Vehicle with Seatbelt On</strong>
                <p className="text-xs text-slate-400 mt-0.5">
                  Unless your vehicle is smoking, on fire, or there is a secure concrete barrier on the right side, remain belted in your seat. Never stand outside behind your trunk or beside traffic lanes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                3
              </div>
              <div>
                <strong className="text-white block font-semibold">Exit Only from the Passenger Side (Away from Traffic)</strong>
                <p className="text-xs text-slate-400 mt-0.5">
                  If you must exit the car, slide over and exit through the right passenger door. Step far onto the grassy embankment or behind the guardrail.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                4
              </div>
              <div>
                <strong className="text-white block font-semibold">Turn Wheels Sharp Right</strong>
                <p className="text-xs text-slate-400 mt-0.5">
                  Turn your front tires away from the road toward the shoulder or curb so your car will not roll forward into lanes if struck. Set the emergency parking brake.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                5
              </div>
              <div>
                <strong className="text-white block font-semibold">Do Not Change a Driver-Side Tire Alone in Traffic</strong>
                <p className="text-xs text-slate-400 mt-0.5">
                  Working inches from 70 mph traffic is extremely hazardous. Our heavy rollback flatbeds use commercial 360-degree LED strobe beacons to block traffic and protect you.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-500 text-white font-bold font-display text-base tracking-wider rounded text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Dispatch: {COMPANY.phone}</span>
            </a>
            <button
              onClick={() => {
                closeSafetyModal();
                openDispatchModal();
              }}
              className="flex-1 py-3 px-4 bg-amber-400 hover:bg-amber-300 text-black font-extrabold uppercase text-xs tracking-wider rounded text-center font-display"
            >
              Request Help Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
