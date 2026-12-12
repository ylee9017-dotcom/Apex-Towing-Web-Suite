import React from 'react';
import { FileText } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export function TermsPage() {
  return (
    <>
      <SEOHead
        title="Terms of Service | Apex Pro Towing & Recovery LLC"
        description="Terms of service for emergency towing, roadside assistance, vehicle release, and commercial fleet recovery with Apex Pro Towing in Austin, TX."
        canonicalPath="/terms"
      />

      <div className="bg-[#0D0F12] border-b border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Terms of Service' }]} />
        </div>
      </div>

      <div className="py-16 bg-[#0D0F12]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 text-sm text-slate-300 leading-relaxed">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <FileText className="w-4 h-4" />
            <span>Service Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-white uppercase tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-400">
            Effective Date: January 1, 2026 · {COMPANY.legalName} ({COMPANY.licenses.tdlr})
          </p>

          <div className="space-y-4 pt-4 border-t border-neutral-800">
            <h2 className="text-xl font-display font-bold text-white uppercase">1. Scope of Emergency & Scheduled Services</h2>
            <p>
              By requesting towing, winching, jump start, lockout, fuel delivery, or heavy-duty recovery services from {COMPANY.name}, you confirm that you are the registered vehicle owner, authorized driver, or designated fleet representative authorized to approve vehicle movement and payment.
            </p>

            <h2 className="text-xl font-display font-bold text-white uppercase pt-2">2. Upfront Pricing & Cancellations</h2>
            <p>
              All standard passenger and roadside services are quoted upfront prior to truck dispatch. If a customer cancels a dispatch request after a driver has already departed and traveled more than 5 minutes toward the scene, a dry-run dispatch fee may apply unless the cancellation was due to an emergency police directive.
            </p>

            <h2 className="text-xl font-display font-bold text-white uppercase pt-2">3. Lockout Verification & Safety</h2>
            <p>
              In accordance with Texas state regulations, technicians must verify a valid government-issued photo ID alongside vehicle registration or insurance documentation prior to unlocking any locked vehicle. If ownership documentation is locked inside the cabin, verification will occur immediately upon door opening.
            </p>

            <h2 className="text-xl font-display font-bold text-white uppercase pt-2">4. Liability & On-Hook Coverage</h2>
            <p>
              {COMPANY.name} maintains {COMPANY.licenses.insurance}. Operators conduct pre-loading 360-degree digital photography to document pre-existing body or bumper conditions. We are not responsible for unmounted personal belongings left loose inside the passenger cabin or trunk during transport.
            </p>

            <h2 className="text-xl font-display font-bold text-white uppercase pt-2">5. Governing Law</h2>
            <p>
              These terms are governed by the laws of the State of Texas and Texas Department of Licensing and Regulation (TDLR) administrative rules. For billing or customer service inquiries, email <a href={`mailto:${COMPANY.email}`} className="text-amber-400 underline">{COMPANY.email}</a>.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
