import React, { useState } from 'react';
import { Phone, AlertCircle, Menu, X, Shield, Clock } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { Link, useNavigation } from '../../context/NavigationContext';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openDispatchModal, openSafetyModal } = useNavigation();

  return (
    <>
      {/* Top Emergency Dispatch Notification Ribbon (Desktop/Tablet only to respect mobile 15% sticky cap) */}
      <div className="hidden md:block bg-[#12151B] border-b border-neutral-800 text-xs py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5 font-medium text-amber-400">
              <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Live 24/7 Dispatch Active</span>
            </span>
            <span className="text-neutral-600">|</span>
            <span className="text-slate-400">
              Avg Austin Metro ETA: <strong className="text-white tabular-nums">18–25 Mins</strong>
            </span>
            <span className="text-neutral-600">|</span>
            <span className="text-slate-400">
              TDLR #00649214VS · $5M Insured
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto text-xs">
            <button
              onClick={openSafetyModal}
              className="text-amber-400 hover:text-amber-300 font-medium flex items-center gap-1 transition-colors"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Breakdown Safety Checklist</span>
            </button>
            <span className="text-neutral-700">|</span>
            <span className="text-slate-400 hidden lg:inline">34 Trucks On Duty</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header - Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#0D0F12]/95 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-xl sm:text-2xl font-display font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-amber-400 transition-colors"
          >
            <div className="w-8 h-8 rounded bg-amber-400 text-black flex items-center justify-center font-black text-lg italic shadow-sm group-hover:scale-105 transition-transform">
              A
            </div>
            <span>APEX PRO TOWING</span>
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold tracking-wide text-slate-200">
            <Link
              href="/services"
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </Link>
            <Link
              href="/locations"
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              Service Areas
            </Link>
            <Link
              href="/pricing"
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              Pricing
            </Link>
            <Link
              href="/commercial-fleet"
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              Commercial Fleet
            </Link>
            <Link
              href="/contact"
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </Link>
          </nav>

          {/* Zone 3: 1 primary CTA button (Call Now 24/7) */}
          <div className="hidden sm:flex items-center shrink-0">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="px-4 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-500 rounded transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 shadow-sm"
            >
              <Phone className="w-4 h-4" />
              <span className="font-display text-base tracking-wide">Call Now 24/7 · {COMPANY.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="px-3 py-2 bg-red-600 text-white rounded font-display font-bold text-sm flex items-center gap-1.5 whitespace-nowrap shrink-0"
              aria-label="Call Dispatch Now"
            >
              <Phone className="w-4 h-4" />
              <span>Call 24/7</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white rounded bg-neutral-900 border border-neutral-800"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#15181E] border-b border-neutral-800 px-6 py-6 space-y-4">
            <div className="grid grid-cols-2 gap-3 pb-3 border-b border-neutral-800">
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="py-3 px-4 bg-red-600 hover:bg-red-500 text-white font-bold text-center rounded flex items-center justify-center gap-2 text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call Dispatch</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openDispatchModal();
                }}
                className="py-3 px-4 bg-amber-400 hover:bg-amber-300 text-black font-bold text-center rounded text-sm uppercase tracking-wide"
              >
                Request Help
              </button>
            </div>

            <nav className="flex flex-col space-y-3 pt-2 text-base font-semibold text-slate-200">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/services"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 transition-colors"
              >
                All 9 Services Hub
              </Link>
              <Link
                href="/locations"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 transition-colors"
              >
                Austin & Regional Areas
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 transition-colors"
              >
                Transparent Rates & Calculator
              </Link>
              <Link
                href="/commercial-fleet"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 transition-colors"
              >
                Commercial & Fleet Accounts
              </Link>
              <Link
                href="/reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 transition-colors"
              >
                Customer Reviews (1,480+)
              </Link>
              <Link
                href="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 transition-colors"
              >
                Towing Tips & Safety Guides
              </Link>
              <Link
                href="/faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 transition-colors"
              >
                Frequently Asked Questions
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 transition-colors"
              >
                About Apex Pro Towing
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-amber-400 transition-colors"
              >
                Contact & Dispatch HQ
              </Link>
            </nav>

            <div className="pt-4 border-t border-neutral-800 text-xs text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-amber-400" />
                <span>TDLR #00649214VS · $5M Insured</span>
              </span>
              <span className="text-white font-medium">Austin, TX</span>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
