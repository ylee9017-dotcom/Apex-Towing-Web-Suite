import React from 'react';
import { PhoneCall, Navigation2, CheckCircle2 } from 'lucide-react';

export function ProcessSteps() {
  const steps = [
    {
      num: "01",
      icon: PhoneCall,
      title: "Call or Share Location",
      desc: "Dial (512) 890-8690 or tap 'Request Help'. Our automated GPS geolocator locks onto your breakdown site and dispatches the nearest truck within 90 seconds."
    },
    {
      num: "02",
      icon: Navigation2,
      title: "Track Live Driver Arrival",
      desc: "Receive real-time text status updates showing your certified driver's name, truck unit number, and live GPS map tracking their arrival (18–25 min average)."
    },
    {
      num: "03",
      icon: CheckCircle2,
      title: "Zero-Damage Transport",
      desc: "We secure your vehicle using soft 8-point wheel straps and hydraulic low-approach flatbeds, delivering it safely to your mechanic or home."
    }
  ];

  return (
    <section className="py-16 bg-[#0D0F12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            How It Works · 3 Simple Steps
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
            Rapid Emergency Roadside Recovery
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            No endless call center menus. When you call, you speak directly to a local Austin dispatcher who coordinates immediate help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 relative hover:border-neutral-700 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-display font-black text-3xl text-neutral-700 select-none">
                    {s.num}
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
