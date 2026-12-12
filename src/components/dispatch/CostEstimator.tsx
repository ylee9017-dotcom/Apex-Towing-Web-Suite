import React, { useState, useMemo } from 'react';
import { Calculator, CheckCircle2, Shield, ArrowRight, Phone } from 'lucide-react';
import { calculateQuote, VehicleClass, ServiceCategory, formatCurrency } from '../../utils/pricing';
import { useNavigation } from '../../context/NavigationContext';
import { COMPANY } from '../../data/company';

export function CostEstimator() {
  const { openDispatchModal } = useNavigation();

  const [serviceType, setServiceType] = useState<ServiceCategory>('tow');
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('sedan');
  const [miles, setMiles] = useState<number>(8);
  const [fuelGallons, setFuelGallons] = useState<number>(3);
  const [winchDifficulty, setWinchDifficulty] = useState<'light' | 'medium' | 'heavy'>('light');

  const quote = useMemo(() => {
    return calculateQuote({
      serviceType,
      vehicleClass,
      estimatedMiles: miles,
      fuelGallons,
      winchDifficulty
    });
  }, [serviceType, vehicleClass, miles, fuelGallons, winchDifficulty]);

  return (
    <div className="bg-[#15181E] border border-neutral-800 rounded-lg p-6 sm:p-8 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Calculator className="w-4 h-4" />
            <span>Instant Upfront Calculator</span>
          </div>
          <h3 className="text-2xl font-display font-extrabold text-white tracking-tight">
            Transparent Price Estimator
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            100% transparent pricing. No hidden night-shift surcharges, credit card fees, or surprise destination bills.
          </p>
        </div>

        <div className="bg-[#1C2027] border border-neutral-800 px-4 py-2 rounded text-right shrink-0">
          <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Estimated Total</div>
          <div className="font-display font-black text-3xl text-amber-400 tabular-nums">
            {formatCurrency(quote.estimatedTotal)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
        {/* Left Column: Form Controls */}
        <div className="space-y-5">
          {/* 1. Service Type Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Select Service Required
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'tow', label: 'Flatbed Tow' },
                { id: 'jump_start', label: 'Jump Start' },
                { id: 'flat_tire', label: 'Flat Tire Change' },
                { id: 'lockout', label: 'Car Lockout' },
                { id: 'fuel_delivery', label: 'Fuel Delivery' },
                { id: 'winch_out', label: 'Winch / Recovery' }
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setServiceType(s.id as ServiceCategory)}
                  className={`py-2 px-2.5 text-xs font-semibold rounded border transition-colors text-left ${
                    serviceType === s.id
                      ? 'bg-amber-400 text-black border-amber-400 font-bold shadow-sm'
                      : 'bg-[#1C2027] text-slate-300 border-neutral-700 hover:border-slate-500'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Vehicle Class Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Vehicle Classification
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'sedan', label: 'Sedan / Coupe / Compact', desc: 'Standard cars' },
                { id: 'suv', label: 'SUV / Minivan / 1/2-Ton', desc: 'Mid-size crossovers' },
                { id: 'specialty', label: 'Exotic / Lowered / Moto', desc: 'Race ramps & chocks' },
                { id: 'commercial', label: 'Commercial Class 6-8', desc: 'Heavy semi / bus / RV' }
              ].map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVehicleClass(v.id as VehicleClass)}
                  className={`p-2.5 rounded border text-left transition-colors ${
                    vehicleClass === v.id
                      ? 'bg-amber-400/10 border-amber-400 text-white'
                      : 'bg-[#1C2027] border-neutral-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <div className="font-semibold text-xs text-white">{v.label}</div>
                  <div className="text-[10px] text-slate-400">{v.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Conditional Sliders based on service */}
          {serviceType === 'tow' && (
            <div className="space-y-2 bg-[#1C2027] p-3.5 rounded border border-neutral-800">
              <div className="flex items-center justify-between text-xs">
                <label className="font-semibold text-slate-300">
                  Estimated Loaded Tow Mileage:
                </label>
                <span className="font-mono font-bold text-amber-400 text-sm tabular-nums">
                  {miles} Miles
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={miles}
                onChange={(e) => setMiles(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1 mi (Local)</span>
                <span>25 mi (Cross-Metro)</span>
                <span>50 mi (Interstate)</span>
              </div>
            </div>
          )}

          {serviceType === 'fuel_delivery' && (
            <div className="space-y-2 bg-[#1C2027] p-3.5 rounded border border-neutral-800">
              <div className="flex items-center justify-between text-xs">
                <label className="font-semibold text-slate-300">
                  Gallons of Fuel Delivered:
                </label>
                <span className="font-mono font-bold text-amber-400 text-sm tabular-nums">
                  {fuelGallons} Gallons
                </span>
              </div>
              <input
                type="range"
                min="2"
                max="5"
                value={fuelGallons}
                onChange={(e) => setFuelGallons(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          )}

          {serviceType === 'winch_out' && (
            <div className="space-y-2 bg-[#1C2027] p-3.5 rounded border border-neutral-800">
              <label className="block text-xs font-semibold text-slate-300">
                Extraction Terrain Difficulty:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'light', label: 'Light Ditch / Sand' },
                  { id: 'medium', label: 'Deep Mud / Culvert' },
                  { id: 'heavy', label: 'Steep Ravine / Rollover' }
                ].map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWinchDifficulty(w.id as 'light' | 'medium' | 'heavy')}
                    className={`py-1.5 px-2 text-[11px] font-semibold rounded border transition-colors ${
                      winchDifficulty === w.id
                        ? 'bg-amber-400 text-black border-amber-400'
                        : 'bg-[#12151B] text-slate-400 border-neutral-700'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Itemized Line-Item Breakdown */}
        <div className="bg-[#1C2027] border border-neutral-800 rounded p-5 flex flex-col justify-between space-y-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 pb-3 border-b border-neutral-800">
              Itemized Quote Breakdown
            </h4>

            <div className="space-y-3 pt-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-300 text-xs">Base Hookup / Dispatch Fee:</span>
                <span className="font-mono text-white font-semibold">
                  {formatCurrency(quote.baseHookupFee)}
                </span>
              </div>

              {quote.miles > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 text-xs">
                    Loaded Mileage ({quote.miles} mi @ {formatCurrency(quote.mileageRate)}/mi):
                  </span>
                  <span className="font-mono text-white font-semibold">
                    {formatCurrency(quote.mileageCost)}
                  </span>
                </div>
              )}

              {quote.supplementaryFee > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 text-xs">
                    {quote.supplementaryDescription}:
                  </span>
                  <span className="font-mono text-white font-semibold">
                    {formatCurrency(quote.supplementaryFee)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between text-xs text-emerald-400">
                <span>Credit Card & Admin Processing Fee:</span>
                <span className="font-mono font-bold">$0.00 (Waived)</span>
              </div>

              <div className="pt-3 border-t border-neutral-700 flex items-center justify-between">
                <span className="text-sm font-bold text-white uppercase tracking-wide">
                  Total Estimated Cost:
                </span>
                <span className="font-display font-extrabold text-2xl text-amber-400 tabular-nums">
                  {formatCurrency(quote.estimatedTotal)}
                </span>
              </div>
            </div>

            <div className="mt-4 p-3 bg-[#12151B] border border-neutral-800 rounded text-[11px] text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-200 font-semibold">
                <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{quote.guaranteedText}</span>
              </div>
              <p>
                Includes $5M cargo insurance coverage, digital photo documentation, and direct itemized insurance receipt for 100% claim reimbursement.
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <button
              onClick={() => openDispatchModal(`${quote.serviceType === 'tow' ? '24/7 Emergency Flatbed Tow' : 'Roadside Service'}`)}
              className="w-full py-3.5 px-4 bg-amber-400 hover:bg-amber-300 text-black font-extrabold font-display uppercase tracking-wider text-base rounded flex items-center justify-center gap-2 shadow-md transition-transform active:scale-[0.99]"
            >
              <span>Dispatch at This Rate</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="w-full py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 text-slate-200 font-semibold text-xs rounded flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>Or Confirm Rate by Phone: {COMPANY.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
