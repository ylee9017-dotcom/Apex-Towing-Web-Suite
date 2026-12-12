import React from 'react';
import { Shield } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Apex Pro Towing & Recovery LLC"
        description="Privacy policy for Apex Pro Towing: how we handle customer location data, dispatch coordinates, phone records, and billing details."
        canonicalPath="/privacy-policy"
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
        </div>
      </div>

      <div className="py-16 bg-[#0D0F12]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 text-sm text-slate-300 leading-relaxed">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Shield className="w-4 h-4" />
            <span>Legal Notice</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-white uppercase tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-400">
            Effective Date: January 1, 2026 · {COMPANY.legalName}
          </p>

          <div className="space-y-4 pt-4 border-t border-neutral-800">
            <h2 className="text-xl font-display font-bold text-white uppercase">1. Information We Collect for Roadside Dispatch</h2>
            <p>
              When you call, transmit a service request, or use the &quot;Share My Location&quot; browser feature, {COMPANY.name} collects the minimum necessary data to perform emergency recovery services: your name, contact phone number, vehicle specifications (year, make, model), and precise physical or GPS coordinates.
            </p>

            <h2 className="text-xl font-display font-bold text-white uppercase pt-2">2. Geolocation API Usage</h2>
            <p>
              Our website requests access to your device&apos;s Geolocation API strictly when you click &quot;Share My Location&quot;. This data is utilized exclusively in real time to populate your breakdown coordinates and map link for the responding tow truck driver. We do not track background location or sell geolocation coordinates.
            </p>

            <h2 className="text-xl font-display font-bold text-white uppercase pt-2">3. Payment Security & Data Retention</h2>
            <p>
              Credit and debit card transactions conducted in the field are processed using PCI-DSS compliant encrypted mobile terminals. We do not store raw credit card numbers or security CVV codes on our local servers. Service records and digital dispatch receipts are retained to comply with Texas Department of Licensing and Regulation (TDLR) audit standards.
            </p>

            <h2 className="text-xl font-display font-bold text-white uppercase pt-2">4. Contact Our Privacy Officer</h2>
            <p>
              For privacy inquiries or to request deletion of non-regulatory customer logs, contact us at: <a href={`mailto:${COMPANY.email}`} className="text-amber-400 underline">{COMPANY.email}</a> or write to {COMPANY.hqAddress.full}.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
