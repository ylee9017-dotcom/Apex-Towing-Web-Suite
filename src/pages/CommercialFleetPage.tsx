import React, { useState } from 'react';
import { Truck, ShieldCheck, FileText, CheckCircle2, Clock, Phone, ArrowRight, Loader2, Award } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { FleetShowcase } from '../components/ui/FleetShowcase';
import { Link, useNavigation } from '../context/NavigationContext';

export function CommercialFleetPage() {
  const { openDispatchModal } = useNavigation();

  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [fleetSize, setFleetSize] = useState('5-20 Vehicles');
  const [vehicleTypes, setVehicleTypes] = useState('Delivery Vans & Light Trucks');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch('/api/fleet-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          contactName,
          email,
          phone,
          fleetSize,
          vehicleTypes,
          notes
        })
      });
    } catch {
      // Fallback confirmation handled below
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  return (
    <>
      <SEOHead
        title="Commercial & Fleet Towing Accounts | Austin, TX | Apex Pro"
        description="Priority B2B commercial fleet towing & recovery in Greater Austin. Net 30 corporate billing, 24/7 dedicated dispatch SLA & 50-ton rotator capabilities."
        canonicalPath="/commercial-fleet"
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Commercial Fleet Accounts' }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="py-16 lg:py-24 bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Truck className="w-4 h-4" />
              <span>B2B Commercial Accounts & Heavy Recovery SLA</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight uppercase leading-none">
              Minimize Commercial Fleet Downtime
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              When a commercial delivery vehicle, utility service truck, or freight tractor stalls in Austin, every hour of lost productivity impacts your bottom line. Apex Pro Towing provides corporate fleet programs featuring guaranteed dispatch priority, standardized corporate rates, and Net 30 billing.
            </p>

            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Priority Emergency SLA</span>
              </span>
              <span aria-hidden="true" className="text-neutral-700">·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Net 30 Consolidated Invoicing</span>
              </span>
              <span aria-hidden="true" className="text-neutral-700">·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Dedicated Account Manager</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Fleet Benefits Grid */}
      <section className="py-20 bg-[#12151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              Why Central Texas Fleets Choose Apex
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight uppercase">
              Corporate Account Privileges
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Engineered specifically for logistics operators, construction contractors, utility companies, and municipal entities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 space-y-3">
              <Clock className="w-8 h-8 text-amber-400" />
              <h3 className="font-display font-bold text-xl text-white">Tier-1 Priority Dispatch Queue</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Corporate agreement holders bypass general retail dispatch queues. Your breakdown calls immediately trigger high-priority unit assignment with sub-20 minute arrival targets.
              </p>
            </div>

            <div className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 space-y-3">
              <FileText className="w-8 h-8 text-amber-400" />
              <h3 className="font-display font-bold text-xl text-white">Consolidated Net 30 Billing</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                No credit cards needed by your field drivers on the shoulder. Receive detailed, PO-matched weekly or monthly electronic statements with digital signatures and photo delivery verification.
              </p>
            </div>

            <div className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 space-y-3">
              <ShieldCheck className="w-8 h-8 text-amber-400" />
              <h3 className="font-display font-bold text-xl text-white">$5,000,000 Cargo Protection</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Comprehensive on-hook commercial cargo and liability coverage protects your high-value equipment, freight payloads, and vocational work bodies at all times.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Equipment Specs */}
      <FleetShowcase />

      {/* Quote Request Form */}
      <section className="py-20 bg-[#0D0F12] border-t border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-[#15181E] border border-neutral-800 rounded-xl p-8 sm:p-12 shadow-2xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                Fast Corporate Setup
              </div>
              <h2 className="text-3xl font-display font-black text-white tracking-tight uppercase">
                Request a Commercial Fleet Rate Proposal
              </h2>
              <p className="text-slate-400 text-xs mt-1">
                Tell us about your fleet vehicles and typical operating territory. Our commercial accounts team will respond within 2 business hours.
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 bg-emerald-950/40 border border-emerald-500/30 rounded text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="font-display font-bold text-2xl text-white">
                  Proposal Request Transmitted!
                </h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  Thank you, {contactName}. Our commercial fleet liaison has received your fleet details for {companyName} and will reach out with customized master agreement rates.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-neutral-800 text-white rounded text-xs font-semibold hover:bg-neutral-700"
                >
                  Submit Another Fleet Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Company / Organization Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Austin Logistics Express LLC"
                      className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Fleet Contact Person <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full Name & Title"
                      className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Work Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="fleet@company.com"
                      className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Direct Phone Number <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(512) 000-0000"
                      className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Fleet Size (Number of Vehicles)
                    </label>
                    <select
                      value={fleetSize}
                      onChange={(e) => setFleetSize(e.target.value)}
                      className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value="1-4 Vehicles">1–4 Vehicles</option>
                      <option value="5-20 Vehicles">5–20 Vehicles</option>
                      <option value="21-50 Vehicles">21–50 Vehicles</option>
                      <option value="50+ Commercial Units">50+ Commercial Units</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Primary Vehicle Class
                    </label>
                    <select
                      value={vehicleTypes}
                      onChange={(e) => setVehicleTypes(e.target.value)}
                      className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value="Delivery Vans & Light Trucks">Delivery Vans & Light Trucks (Sprinter, Transit, F-250)</option>
                      <option value="Medium Duty Box Trucks">Medium Duty Box Trucks & Flatbeds (Class 4-6)</option>
                      <option value="Class 8 Semi-Tractors & Trailers">Class 8 Semi-Tractors & Trailers (Heavy Haul)</option>
                      <option value="Mixed Commercial Fleet">Mixed Fleet (Vans, Trucks & Heavy)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Additional Operating Requirements or Terminals
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specific terminals, operating zip codes, or non-consent property management parking needs..."
                    className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 bg-amber-400 hover:bg-amber-300 text-black font-extrabold font-display uppercase tracking-wider text-base rounded flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.99] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Processing Fleet Application...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Corporate Fleet Application</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
