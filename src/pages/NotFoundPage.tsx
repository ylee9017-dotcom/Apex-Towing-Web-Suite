import React from 'react';
import { AlertTriangle, Phone, ArrowLeft, Navigation } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SEOHead } from '../components/layout/SEOHead';
import { Link, useNavigation } from '../context/NavigationContext';

export function NotFoundPage() {
  const { openDispatchModal } = useNavigation();

  return (
    <>
      <SEOHead
        title="Page Not Found (404) | Apex Pro Towing Austin, TX"
        description="The requested page could not be found. If you need 24/7 emergency towing or roadside assistance in Austin, call (512) 890-8690."
      />

      <section className="py-24 bg-[#0D0F12] min-h-[70vh] flex items-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            <span>Error 404 · Route Not Found</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-display font-black text-white uppercase tracking-tight">
            Detour Ahead
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            The page you are looking for has moved or doesn&apos;t exist. If you are stranded on the road right now and need immediate assistance, call our 24/7 Austin dispatch or return to the main hub.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="w-full sm:w-auto py-3.5 px-6 bg-red-600 hover:bg-red-500 text-white rounded font-display font-extrabold text-lg uppercase flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call {COMPANY.phone}</span>
            </a>

            <button
              onClick={() => openDispatchModal()}
              className="w-full sm:w-auto py-3.5 px-6 bg-amber-400 hover:bg-amber-300 text-black rounded font-display font-black text-base uppercase flex items-center justify-center gap-2"
            >
              <Navigation className="w-5 h-5" />
              <span>Request Tow Now</span>
            </button>

            <Link
              href="/"
              className="w-full sm:w-auto py-3.5 px-6 bg-neutral-800 hover:bg-neutral-700 text-white rounded font-semibold text-sm flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
