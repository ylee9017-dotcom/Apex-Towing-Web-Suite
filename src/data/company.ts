/**
 * Apex Pro Towing & Roadside Assistance - Central Company Data
 */

export const COMPANY = {
  name: "Apex Pro Towing & Roadside Assistance",
  shortName: "Apex Pro Towing",
  legalName: "Apex Pro Towing & Recovery LLC",
  tagline: "Fast. Safe. On Our Way.",
  subTagline: "24/7 Heavy-Duty, Flatbed & Emergency Roadside Dispatch in Greater Austin",
  phone: "(512) 890-8690",
  phoneRaw: "+15128908690",
  smsUrl: "sms:+15128908690?body=Emergency%20Tow%20Request:%20I%20need%20roadside%20assistance.",
  whatsAppUrl: "https://wa.me/15128908690?text=Hello%20Apex%20Towing,%20I%20need%20emergency%20roadside%20dispatch.",
  email: "dispatch@apextowingtx.com",
  supportEmail: "support@apextowingtx.com",
  hqAddress: {
    street: "4801 E 7th St",
    city: "Austin",
    state: "TX",
    zip: "78702",
    full: "4801 E 7th St, Austin, TX 78702"
  },
  yearsInBusiness: 18,
  foundedYear: 2008,
  fleetSize: 34,
  avgResponseTimeMin: 18,
  avgResponseTimeMax: 25,
  rating: 4.9,
  reviewCount: 1480,
  licenses: {
    tdlr: "TDLR #00649214VS",
    usDot: "US DOT #3189402",
    mcNumber: "MC-981240",
    insurance: "$5,000,000 Commercial Liability & On-Hook Cargo Coverage",
    bonded: "Bonded & State-Certified Incident Management Operators",
    policeAuthorized: "City of Austin & Travis County Authorized Law Enforcement Tow Provider"
  },
  primaryRegion: "Austin, TX Metro",
  countiesServed: ["Travis County", "Williamson County", "Hays County", "Bastrop County", "Burnet County"],
  images: {
    heroNightFlatbed: "/src/assets/images/hero_flatbed_night_1797037737536.jpg",
    heavyDutyRotator: "/src/assets/images/heavy_duty_rotator_1797037738517.jpg",
    roadsideAssist: "/src/assets/images/roadside_service_assist_1797037738869.jpg",
    motorcycleFlatbed: "/src/assets/images/motorcycle_flatbed_tow_1797037739581.jpg",
    fleetLineup: "/src/assets/images/fleet_depot_lineup_1797037739569.jpg"
  }
};

export const TRUST_BADGES = [
  { label: "Average Arrival", value: "18-25 Min", sub: "Live GPS Computer Dispatch" },
  { label: "Fleet Ready", value: "34 Trucks", sub: "Flatbeds & 50T Rotators" },
  { label: "Fully Insured", value: "$5,000,000", sub: "TDLR #00649214VS" },
  { label: "Customer Rating", value: "4.9 / 5.0", sub: "1,480+ Austin Motorists" }
];
