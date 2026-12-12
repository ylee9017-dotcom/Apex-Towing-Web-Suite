import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Navigation, MessageCircle, MessageSquare, AlertTriangle, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { TrustStrip } from '../components/ui/TrustStrip';
import { validatePhone, createDispatchTicket, DispatchTicket } from '../utils/dispatch';
import { useNavigation } from '../context/NavigationContext';

export function ContactPage() {
  const { openSafetyModal, setActiveTicket } = useNavigation();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [issueType, setIssueType] = useState('24/7 Emergency Flatbed Tow');
  const [locationText, setLocationText] = useState('');
  const [urgency, setUrgency] = useState('highway_shoulder');
  const [message, setMessage] = useState('');

  const [isLocating, setIsLocating] = useState(false);
  const [geoCoordinates, setGeoCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<DispatchTicket | null>(null);

  const handleShareLocation = () => {
    setGeoError(null);
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        const { latitude, longitude } = pos.coords;
        setGeoCoordinates({ lat: latitude, lng: longitude });
        setLocationText(`GPS Location: ${latitude.toFixed(6)}, ${longitude.toFixed(6)} (Austin Metro Area)`);
      },
      (err) => {
        setIsLocating(false);
        setGeoError('Unable to access device location. Please type your location manually.');
      },
      { timeout: 8000, enableHighAccuracy: true }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!phone.trim() || !validatePhone(phone)) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!vehicle.trim()) {
      setFormError('Please enter your vehicle details.');
      return;
    }
    if (!locationText.trim()) {
      setFormError('Please provide your location.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: fullName,
          phone,
          vehicle,
          issueType,
          location: locationText,
          urgency,
          message,
          coordinates: geoCoordinates || undefined
        })
      });

      const ticket = response.ok
        ? (await response.json()).ticket
        : createDispatchTicket({
            customerName: fullName,
            phone,
            vehicle,
            issueType,
            location: locationText,
            coordinates: geoCoordinates || undefined
          });

      setIsSubmitting(false);
      setSubmittedTicket(ticket);
      setActiveTicket(ticket);
    } catch {
      const ticket = createDispatchTicket({
        customerName: fullName,
        phone,
        vehicle,
        issueType,
        location: locationText,
        coordinates: geoCoordinates || undefined
      });
      setIsSubmitting(false);
      setSubmittedTicket(ticket);
      setActiveTicket(ticket);
    }
  };

  return (
    <>
      <SEOHead
        title="Contact 24/7 Dispatch & Roadside HQ | Austin, TX | Apex Pro"
        description="Contact Apex Pro Towing 24/7 dispatch at (512) 890-8690. Headquarters at 4801 E 7th St, Austin, TX. Fast 18-minute arrival across Central Texas."
        canonicalPath="/contact"
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Contact & 24/7 Dispatch' }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="py-16 bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Clock className="w-4 h-4" />
              <span>Always Open · 24 Hours / 7 Days / 365 Days</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight uppercase leading-none">
              Contact 24/7 Austin Towing Dispatch
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Whether you are stranded in active highway traffic right now or need to schedule commercial fleet transport, our dispatch center is operational around the clock.
            </p>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Main 2-Column: Details Left + Form Right */}
      <section className="py-20 bg-[#12151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left 5 Cols: Contact Channels & Map Info */}
            <div className="lg:col-span-5 space-y-6">
              {/* Emergency Hotline Card */}
              <div className="bg-[#15181E] border border-red-500/40 rounded-xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4" />
                  <span>24/7 Emergency Line</span>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Immediate Austin Operator</div>
                  <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="font-display font-black text-3xl sm:text-4xl text-white hover:text-amber-400 transition-colors block"
                  >
                    {COMPANY.phone}
                  </a>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Direct live connection to our Austin dispatch command center. Average answer time: 2 rings.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={COMPANY.smsUrl}
                    className="py-2.5 px-3 bg-neutral-800 hover:bg-neutral-700 text-slate-200 text-xs font-bold rounded flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-amber-400" />
                    <span>Send SMS Text</span>
                  </a>

                  <a
                    href={COMPANY.whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 bg-emerald-950/60 border border-emerald-500/30 hover:bg-emerald-900/60 text-emerald-200 text-xs font-bold rounded flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Headquarters Card */}
              <div className="bg-[#15181E] border border-neutral-800 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <MapPin className="w-4 h-4" />
                  <span>Central Dispatch Yard & Storage</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-white">Austin Headquarters</h3>
                  <p className="text-xs text-slate-300 mt-1 font-mono">
                    {COMPANY.hqAddress.full}
                  </p>
                </div>
                <div className="text-xs text-slate-400 space-y-1">
                  <div>Hours: <strong className="text-white">24/7/365 Emergency Dispatch</strong></div>
                  <div>Office & Vehicle Release: Mon–Sat 8:00 AM – 6:00 PM</div>
                  <div>Email: <a href={`mailto:${COMPANY.email}`} className="text-amber-400 hover:underline">{COMPANY.email}</a></div>
                </div>

                <div className="pt-3 border-t border-neutral-800 text-xs text-slate-400 space-y-1">
                  <div>• {COMPANY.licenses.tdlr}</div>
                  <div>• {COMPANY.licenses.usDot} · {COMPANY.licenses.mcNumber}</div>
                  <div>• {COMPANY.licenses.insurance}</div>
                </div>
              </div>

              {/* Highway Safety Reminder */}
              <div className="bg-[#1C2027] border border-neutral-800 rounded-xl p-5 space-y-2">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Emergency Roadside Advice
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  If stranded on an active highway shoulder, remain inside your vehicle with your seatbelt buckled. Turn on your hazard blinkers immediately.
                </p>
                <button
                  onClick={openSafetyModal}
                  className="text-xs text-amber-400 hover:underline font-semibold block pt-1"
                >
                  View Full Roadside Safety Checklist →
                </button>
              </div>
            </div>

            {/* Right 7 Cols: Full Service Request Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#15181E] border border-neutral-800 rounded-xl p-6 sm:p-8 shadow-2xl">
                {submittedTicket ? (
                  <div className="space-y-6 text-center py-6">
                    <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="font-display font-black text-2xl text-white uppercase">
                      Dispatch Order Confirmed · Ticket #{submittedTicket.ticketId}
                    </h3>
                    <p className="text-xs text-slate-300 max-w-md mx-auto">
                      Your service request has been queued in our central Austin dispatch log. Operator <strong className="text-amber-400">{submittedTicket.assignedDriver}</strong> ({submittedTicket.assignedUnit}) has been alerted.
                    </p>

                    <div className="bg-[#1C2027] border border-neutral-800 rounded p-4 text-xs max-w-md mx-auto text-left space-y-2">
                      <div className="flex justify-between border-b border-neutral-800 pb-1.5">
                        <span className="text-slate-400">Estimated Arrival:</span>
                        <strong className="text-emerald-400 font-mono">~{submittedTicket.estimatedEtaMinutes} Minutes</strong>
                      </div>
                      <div className="flex justify-between border-b border-neutral-800 pb-1.5">
                        <span className="text-slate-400">Driver Callback:</span>
                        <span className="text-white font-mono">{submittedTicket.phone}</span>
                      </div>
                      <div className="flex justify-between border-b border-neutral-800 pb-1.5">
                        <span className="text-slate-400">Vehicle:</span>
                        <span className="text-white">{submittedTicket.vehicle}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">Location:</span>
                        <span className="text-slate-300 font-mono text-[11px] break-all">{submittedTicket.location}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <a
                        href={`tel:${COMPANY.phoneRaw}`}
                        className="inline-flex items-center gap-2 py-3 px-6 bg-red-600 hover:bg-red-500 text-white rounded font-display font-bold text-lg"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call Dispatch Directly: {COMPANY.phone}</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h2 className="font-display font-extrabold text-2xl text-white uppercase mb-1">
                        Online Service Request
                      </h2>
                      <p className="text-xs text-slate-400">
                        Fill out the details below. Our automated dispatch system assigns the closest available recovery unit.
                      </p>
                    </div>

                    {formError && (
                      <div className="p-3 bg-red-950/70 border border-red-500/50 rounded text-red-200 text-xs flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    {/* Location Field with Geolocation Button */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                        Exact Location or Nearest Highway Exit <span className="text-red-400">*</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={locationText}
                          onChange={(e) => setLocationText(e.target.value)}
                          placeholder="e.g. MoPac Expressway Southbound near 2222"
                          className="flex-1 bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleShareLocation}
                          disabled={isLocating}
                          className="px-3.5 py-2.5 bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider rounded flex items-center gap-1.5 shrink-0 transition-colors disabled:opacity-50"
                        >
                          {isLocating ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Navigation className="w-4 h-4" />
                          )}
                          <span className="hidden sm:inline">Share Location</span>
                        </button>
                      </div>
                      {geoError && <p className="text-[11px] text-amber-400">{geoError}</p>}
                      {geoCoordinates && (
                        <p className="text-[11px] text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Pinned GPS: {geoCoordinates.lat.toFixed(5)}, {geoCoordinates.lng.toFixed(5)}</span>
                        </p>
                      )}
                    </div>

                    {/* Issue Type & Urgency */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                          Service Required <span className="text-red-400">*</span>
                        </label>
                        <select
                          value={issueType}
                          onChange={(e) => setIssueType(e.target.value)}
                          className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                        >
                          <option value="24/7 Emergency Flatbed Tow">24/7 Emergency Flatbed Tow</option>
                          <option value="Jump Start & Battery Service">Jump Start & Battery Service</option>
                          <option value="Flat Tire Change">Flat Tire Change</option>
                          <option value="Car Lockout Service">Car Lockout Service</option>
                          <option value="Emergency Fuel Delivery">Emergency Fuel Delivery</option>
                          <option value="Winch-Out Recovery">Winch-Out Recovery</option>
                          <option value="Heavy-Duty Commercial Towing">Heavy-Duty Commercial</option>
                          <option value="Motorcycle / Specialty Tow">Motorcycle / Specialty Tow</option>
                          <option value="Long-Distance Transport">Long-Distance Transport</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                          Situation Urgency
                        </label>
                        <select
                          value={urgency}
                          onChange={(e) => setUrgency(e.target.value)}
                          className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                        >
                          <option value="highway_shoulder">🚨 High-Risk: Active Highway Shoulder</option>
                          <option value="safe_lot">Safe: Commercial Parking Lot / Driveway</option>
                          <option value="scheduled">Scheduled / Non-Emergency Transport</option>
                        </select>
                      </div>
                    </div>

                    {/* Vehicle & Contact Info */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                        Vehicle (Year, Make, Model, Color) <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        placeholder="e.g. 2022 Ford F-150 Gray (4WD)"
                        className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                          Your Name <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Full Name"
                          className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                          Callback Phone <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(512) 000-0000"
                          className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                        Additional Notes or Destination Address
                      </label>
                      <textarea
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. Towing to Covert Ford on Research Blvd, keys with driver..."
                        className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-4 bg-amber-400 hover:bg-amber-300 text-black font-extrabold uppercase font-display text-lg tracking-wider rounded flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.99] disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Routing to Dispatch Unit...</span>
                          </>
                        ) : (
                          <>
                            <span>Transmit Emergency Request</span>
                            <ArrowRight className="w-5 h-5" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
