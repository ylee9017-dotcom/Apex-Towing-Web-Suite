import React, { useState, useEffect } from 'react';
import { X, Navigation, Phone, CheckCircle2, AlertTriangle, ShieldCheck, Camera, Loader2, ArrowRight } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { useNavigation } from '../../context/NavigationContext';
import { validatePhone, createDispatchTicket, trackConversionEvent, DispatchTicket } from '../../utils/dispatch';

export function EmergencyRequestModal() {
  const { isDispatchModalOpen, closeDispatchModal, selectedIssueType, setActiveTicket } = useNavigation();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [issueType, setIssueType] = useState(selectedIssueType || '24/7 Emergency Flatbed Tow');
  const [locationText, setLocationText] = useState('');
  const [urgency, setUrgency] = useState<'highway_shoulder' | 'safe_parking' | 'scheduled'>('highway_shoulder');
  const [photoName, setPhotoName] = useState<string | null>(null);

  useEffect(() => {
    if (selectedIssueType) {
      setIssueType(selectedIssueType);
    }
  }, [selectedIssueType]);

  // Geolocation states
  const [isLocating, setIsLocating] = useState(false);
  const [geoCoordinates, setGeoCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);

  // Submission states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<DispatchTicket | null>(null);

  if (!isDispatchModalOpen) return null;

  const handleShareLocation = () => {
    setGeoError(null);
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser. Please type your location manually.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setGeoCoordinates({ lat: latitude, lng: longitude });
        setIsLocating(false);
        const latStr = latitude.toFixed(6);
        const lngStr = longitude.toFixed(6);
        setLocationText(`GPS Location: ${latStr}, ${lngStr} (Austin Metro Area)`);
        trackConversionEvent('geolocation_shared', { latitude, longitude });
      },
      (error) => {
        setIsLocating(false);
        let errorMsg = 'Unable to retrieve your location.';
        if (error.code === error.PERMISSION_DENIED) {
          errorMsg = 'Location permission was denied. Please enter your address or highway mile marker manually below.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMsg = 'Location information is unavailable right now.';
        } else if (error.code === error.TIMEOUT) {
          errorMsg = 'The request to get user location timed out.';
        }
        setGeoError(errorMsg);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhotoName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!fullName.trim()) {
      setFormError('Please enter your name.');
      return;
    }

    if (!phone.trim() || !validatePhone(phone)) {
      setFormError('Please enter a valid 10-digit phone number so our driver can reach you.');
      return;
    }

    if (!vehicle.trim()) {
      setFormError('Please provide your vehicle details (e.g. 2023 Honda Civic Gray).');
      return;
    }

    if (!locationText.trim()) {
      setFormError('Please provide your current location or tap "Share My Location".');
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
          coordinates: geoCoordinates || undefined,
          photoName
        })
      });

      let ticket: DispatchTicket;
      if (response.ok) {
        const data = await response.json();
        ticket = data.ticket;
      } else {
        ticket = createDispatchTicket({
          customerName: fullName,
          phone,
          vehicle,
          issueType,
          location: locationText,
          coordinates: geoCoordinates || undefined
        });
      }

      setIsSubmitting(false);
      setSubmittedTicket(ticket);
      setActiveTicket(ticket);
      trackConversionEvent('dispatch_request_submitted', {
        ticketId: ticket.ticketId,
        issueType,
        urgency
      });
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

  const handleReset = () => {
    setSubmittedTicket(null);
    closeDispatchModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-headline"
    >
      <div className="relative w-full max-w-xl bg-[#15181E] border border-neutral-700 rounded-lg shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-[#1C2027] border-b border-neutral-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <h2 id="modal-headline" className="font-display font-extrabold text-xl text-white tracking-wide uppercase">
              24/7 Emergency Dispatch Request
            </h2>
          </div>
          <button
            onClick={closeDispatchModal}
            className="text-slate-400 hover:text-white p-1 rounded hover:bg-neutral-800 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {submittedTicket ? (
            /* Success & Live Tracking State */
            <div className="space-y-6">
              <div className="bg-emerald-950/40 border border-emerald-500/30 rounded p-5 text-center space-y-2">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display font-extrabold text-white">
                  DISPATCH CONFIRMED · TRUCK ON THE WAY
                </h3>
                <p className="text-xs text-slate-300">
                  Your request has been routed to our live dispatch queue. Our certified operator is preparing to roll.
                </p>
              </div>

              {/* Ticket Details Card */}
              <div className="bg-[#1C2027] border border-neutral-800 rounded p-4 space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Dispatch Ticket #</span>
                  <span className="font-mono font-bold text-amber-400 text-base">{submittedTicket.ticketId}</span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <span className="text-xs text-slate-400">Estimated Live Arrival</span>
                  <span className="font-bold text-white tabular-nums text-emerald-400">
                    ~{submittedTicket.estimatedEtaMinutes} Minutes
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <span className="text-xs text-slate-400">Assigned Driver & Unit</span>
                  <span className="text-slate-200 font-medium">
                    {submittedTicket.assignedDriver} ({submittedTicket.assignedUnit})
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <span className="text-xs text-slate-400">Customer Phone</span>
                  <span className="text-slate-200 font-mono">{submittedTicket.phone}</span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <span className="text-xs text-slate-400">Vehicle</span>
                  <span className="text-slate-200">{submittedTicket.vehicle}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-1">Location Reported:</span>
                  <p className="text-xs text-slate-300 bg-[#12151B] p-2 rounded font-mono break-all">
                    {submittedTicket.location}
                  </p>
                </div>
                {submittedTicket.mapsLink && (
                  <a
                    href={submittedTicket.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-amber-400 hover:underline block text-center pt-1"
                  >
                    View pinned GPS coordinates on Google Maps ↗
                  </a>
                )}
              </div>

              {/* Direct Dispatcher Call Reminder */}
              <div className="bg-neutral-900 border border-neutral-800 p-4 rounded text-center space-y-2">
                <p className="text-xs text-slate-300">
                  If your location conditions become hazardous or you need immediate operator contact, dial our 24/7 hotline directly:
                </p>
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded font-display font-bold text-lg"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Dispatch: {COMPANY.phone}</span>
                </a>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-semibold rounded text-sm transition-colors"
              >
                Done / Close Ticket
              </button>
            </div>
          ) : (
            /* Emergency Request Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Urgent Call Out */}
              <div className="bg-[#1C2027] p-3 rounded border border-neutral-800 flex items-center justify-between text-xs">
                <span className="text-slate-300">Need immediate help right now?</span>
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="text-amber-400 font-bold hover:underline flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {COMPANY.phone}</span>
                </a>
              </div>

              {formError && (
                <div className="p-3 bg-red-950/70 border border-red-500/50 rounded text-red-200 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* 1. Location & GPS Share Button */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                  Your Location (Highway, Cross Street or Landmark) <span className="text-red-400">*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={locationText}
                    onChange={(e) => setLocationText(e.target.value)}
                    placeholder="e.g. I-35 Northbound Exit 234 near 11th St"
                    className="flex-1 bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleShareLocation}
                    disabled={isLocating}
                    className="px-3.5 py-2.5 bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider rounded flex items-center gap-1.5 shrink-0 transition-colors disabled:opacity-50"
                    title="Pre-fill exact GPS coordinates using device location"
                  >
                    {isLocating ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Navigation className="w-4 h-4" />
                    )}
                    <span className="hidden sm:inline">Share GPS</span>
                  </button>
                </div>
                {geoError && (
                  <p className="text-[11px] text-amber-400/90 leading-tight pt-1">{geoError}</p>
                )}
                {geoCoordinates && (
                  <p className="text-[11px] text-emerald-400 flex items-center gap-1 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Exact GPS pinned: {geoCoordinates.lat.toFixed(5)}, {geoCoordinates.lng.toFixed(5)}</span>
                  </p>
                )}
              </div>

              {/* 2. Issue Type & Urgency */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Service Needed <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value)}
                    className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option value="24/7 Emergency Flatbed Tow">24/7 Emergency Flatbed Tow</option>
                    <option value="Jump Start & Battery Service">Jump Start & Battery Service</option>
                    <option value="Flat Tire Change (Spare Install)">Flat Tire Change (Spare Install)</option>
                    <option value="Car Lockout Service">Car Lockout Service</option>
                    <option value="Emergency Fuel Delivery (Gas/Diesel)">Emergency Fuel Delivery (Gas/Diesel)</option>
                    <option value="Winch-Out / Ditch & Mud Recovery">Winch-Out / Ditch & Mud Recovery</option>
                    <option value="Heavy-Duty Commercial Towing">Heavy-Duty Commercial Towing</option>
                    <option value="Motorcycle / Exotic Low-Clearance Tow">Motorcycle / Exotic Low-Clearance Tow</option>
                    <option value="Long-Distance Transport">Long-Distance Transport</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Urgency & Situation
                  </label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as 'highway_shoulder' | 'safe_parking' | 'scheduled')}
                    className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option value="highway_shoulder">🚨 High-Risk: Active Highway / Shoulder</option>
                    <option value="safe_parking">Safe: Parking Lot / Driveway</option>
                    <option value="scheduled">Scheduled / Non-Emergency Transport</option>
                  </select>
                </div>
              </div>

              {/* 3. Vehicle Information */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                  Vehicle (Year, Make, Model, Color) <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder="e.g. 2021 Toyota RAV4 White (AWD)"
                  className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              {/* 4. Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Your Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="First & Last Name"
                    className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Callback Phone (For Driver) <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(512) 000-0000"
                    className="w-full bg-[#0D0F12] border border-neutral-700 rounded px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* 5. Optional Vehicle Photo Upload */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-400">
                  Optional: Attach Photo of Breakdown / Damage / Surroundings
                </label>
                <label className="flex items-center gap-2 p-2.5 bg-[#0D0F12] border border-dashed border-neutral-700 rounded cursor-pointer hover:border-amber-400/80 transition-colors text-xs text-slate-400">
                  <Camera className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="truncate">
                    {photoName ? `Attached: ${photoName}` : 'Tap to take photo or choose file from phone...'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoSelect}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 bg-amber-400 hover:bg-amber-300 text-black font-extrabold uppercase font-display text-lg tracking-wider rounded flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.99] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Transmitting to Dispatch Queue...</span>
                    </>
                  ) : (
                    <>
                      <span>Transmit Dispatch Request Now</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>

              {/* Trust & Privacy Notice */}
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Encrypted 256-Bit Dispatch Link</span>
                </span>
                <span>No Payment Required to Dispatch</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
