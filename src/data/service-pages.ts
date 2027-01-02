import type { FaqItem } from '@/data/services';

export interface ServicePriceCard {
  label: string;
  price: string;
  sublabel: string;
  featured?: boolean;
}

export interface ServiceFeature {
  title: string;
  description: string;
  badge?: string;
}

export interface ServiceSummaryRow {
  label: string;
  value: string;
}

export interface ServiceRelatedLink {
  title: string;
  subtitle: string;
  href: string;
}

export interface ServiceSchemaSpec {
  name: string;
  serviceType: string;
  description: string;
  shop: 'autoRepair' | 'autoBody';
  offers?: Array<Record<string, unknown>>;
}

export interface ServiceLandingData {
  slug: string;
  route: string;
  shop: 'autoRepair' | 'autoBody';
  title: string;
  description: string;
  breadcrumbName: string;
  eyebrow: string;
  dropOffBadge: string;
  h1Prefix: string;
  h1Accent: string;
  h1Suffix?: string;
  heroLead: string;
  priceCards: ServicePriceCard[];
  priceFootnote: string;
  trustPills: string[];
  directAnswerHeading: string;
  directAnswerBody: string;
  summaryRows: ServiceSummaryRow[];
  featuresEyebrow: string;
  featuresHeading: string;
  featuresIntro: string;
  features: ServiceFeature[];
  termsHeading: string;
  termsParagraphs: string[];
  relatedHeading: string;
  relatedLinks: ServiceRelatedLink[];
  faqHeading: string;
  faqs: FaqItem[];
  schemaService: ServiceSchemaSpec;
}

export const WEST_SIDE_NEIGHBORHOODS = [
  { name: 'West Park', zip: '44111' },
  { name: "Kamm's Corners", zip: '44111' },
  { name: 'Lakewood', zip: '44107' },
  { name: 'Rocky River', zip: '44116' },
  { name: 'Fairview Park', zip: '44126' },
  { name: 'Puritas / Bellaire', zip: '44135' },
  { name: 'Brooklyn', zip: '44144' },
  { name: 'Old Brooklyn', zip: '44109' },
  { name: 'Cudell', zip: '44102' },
  { name: 'Parma & Brook Park', zip: '44129 / 44142' },
];

export const oilChangePage: ServiceLandingData = {
  slug: 'oil-change',
  route: '/services/oil-change/',
  shop: 'autoRepair',
  title: 'Oil Change Cleveland OH | $50 Std & $75 Synthetic | PCS',
  description:
    'Skip quick-lube upsells at 13920 Triskett Rd, Cleveland 44111. $50 standard & $75 full synthetic oil changes (up to 5 qts) + free inspections. Drop-off rec.',
  breadcrumbName: 'Oil Changes',
  eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
  dropOffBadge: 'Walk-ins limited — drop-off recommended',
  h1Prefix: 'Oil Changes in Cleveland, OH — ',
  h1Accent: '$50 Standard & $75 Full Synthetic',
  heroLead:
    'Skip high-pressure quick-lube upsells. Get an honest oil and filter change from experienced West Park mechanics at 13920 Triskett Rd — complete with fluid top-offs, multi-point safety checks, and straightforward pricing.',
  priceCards: [
    {
      label: 'Standard Oil Change',
      price: '$50',
      sublabel: 'Conventional oil & filter • Up to 5 quarts (+$10/qt over 5)',
      featured: true,
    },
    {
      label: 'Full Synthetic Oil Change',
      price: '$75',
      sublabel: 'Full synthetic oil & filter • Up to 5 quarts (+$10/qt over 5)',
      featured: true,
    },
  ],
  priceFootnote:
    'Up to 5 quarts; +$10 per additional quart over 5 quarts. Excludes specialty oil/filters, Ohio sales tax, environmental/shop-supply fees where applicable, and 3% credit card surcharge (0% debit, prepaid, cash, or Snap Loan invoices).',
  trustPills: [
    'Family-Owned Since 1990',
    '12-Mo / 12k-Mi Warranty',
    '4.5★ (289 Google Reviews)',
  ],
  directAnswerHeading: 'How Much Is an Oil Change at PCS Automotive in Cleveland?',
  directAnswerBody:
    'At PCS Automotive (13920 Triskett Rd, Cleveland, OH 44111), a Standard Oil Change is $50 and a Full Synthetic Oil Change is $75 for up to 5 quarts, with fluid levels checked and topped off. Vehicles requiring more than 5 quarts are +$10 per additional quart. Specialty oil or filters, Ohio sales tax, and a 3% credit card surcharge (0% on debit, prepaid, or cash) are extra where applicable. Call (216) 251-3130 Mon–Fri 7:30 AM – 5:00 PM to coordinate drop-off.',
  summaryRows: [
    { label: 'Standard Oil Change', value: '$50 (up to 5 qts; +$10/qt over 5 qts)' },
    { label: 'Full Synthetic Oil Change', value: '$75 (up to 5 qts; +$10/qt over 5 qts)' },
    { label: 'Location & Direct Phone', value: '13920 Triskett Rd, Cleveland 44111 • (216) 251-3130' },
    { label: 'Hours & Scheduling', value: 'Mon–Fri 7:30 AM – 5:00 PM • Walk-ins limited (drop-off rec.)' },
    { label: 'Complimentary Amenities', value: 'Free check-engine scan, free air & flat tire repair, free std bulbs*' },
    { label: 'Payment Terms', value: '0% fee on debit, prepaid, cash & Snap Loan • 3% CC surcharge' },
  ],
  featuresEyebrow: 'More Than a Quick Drain & Fill',
  featuresHeading: 'What Comes With Your Oil Change at 13920 Triskett Rd',
  featuresIntro:
    'Every vehicle that enters our mechanic bays is inspected by seasoned Cleveland technicians — never rushed by commission-driven quick-lube sales scripts.',
  features: [
    {
      title: 'Standard ($50) & Full Synthetic ($75) Oil Service',
      description:
        'Quality conventional or full synthetic motor oil (up to 5 quarts; +$10/qt over 5 quarts), standard oil filter replacement, and under-hood fluid top-off tailored to Northeast Ohio seasonal driving.',
      badge: '$50 / $75',
    },
    {
      title: 'Honest Multi-Point Safety Inspection',
      description:
        'Visual check of belts, hoses, battery, brakes, suspension, and undercarriage leaks so small wear items never surprise you on I-90 or I-480.',
      badge: 'Free Inspection',
    },
    {
      title: 'Free Air Checks & Free Flat Tire Repair',
      description:
        'Need air or have a nail in the tread? We provide free air checks and free flat tire repair (plugging repairable tread punctures — and remounting on the rim if needed; drop-off recommended).',
      badge: 'Free Service',
    },
    {
      title: 'Free Standard Bulb Replacement',
      description:
        'Free Standard Bulb Replacement (standard incandescent/halogen bulbs only; excludes specialty LED/HID assemblies and bumper/housing removal) right here at 13920 Triskett Rd.',
      badge: 'Standard Bulbs Only',
    },
    {
      title: 'Free Check-Engine Diagnostics',
      description:
        'Check-engine light on during your maintenance visit? Initial code scanning and inspections are free; extended electrical or teardown diagnostics are quoted upfront before work begins.',
      badge: 'Free Scan',
    },
    {
      title: '12-Month / 12,000-Mile Warranty & Loaners*',
      description:
        'Qualifying mechanical repairs using PCS-supplied parts carry our 12-month / 12,000-mile parts & labor warranty, with free loaner vehicles* available first-come, first-served for bigger jobs.',
      badge: '12-Mo / 12k-Mi',
    },
  ],
  termsHeading: 'Pricing Details, Ohio Repair Rights & Shop Terms',
  termsParagraphs: [
    'Standard ($50) and Full Synthetic ($75) oil change prices include up to 5 quarts of oil, a standard filter, and fluid top-off. Additional quarts over 5 quarts are +$10 per quart. Specialty oil weights, cartridge/specialty filters, applicable Ohio sales tax, environmental/shop-supply fees where applicable, and the 3% credit card surcharge (0% on debit cards, prepaid cards, cash, or Snap Loan financing invoices) are extra.',
    'Free Standard Bulb Replacement applies to standard incandescent/halogen bulbs only and excludes specialty LED/HID assemblies and bumper or housing removal. Qualifying mechanical repairs carry our 12-month / 12,000-mile parts & labor warranty (normal wear items excluded). Under Ohio OAC 109:4-3-13, any repair above $50 receives your choice of estimate before work begins.',
  ],
  relatedHeading: 'Other Mechanic Services at 13920 Triskett Rd',
  relatedLinks: [
    {
      title: 'Brake Pads & Rotors ($375 / $475)',
      subtitle: 'Front or rear disc brake replacement with 12-mo/12k-mi warranty.',
      href: '/services/brake-repair/',
    },
    {
      title: 'Wheel Alignments ($150)',
      subtitle: 'Precision alignments for cars, SUVs & light trucks (drop-off required).',
      href: '/services/wheel-alignment/',
    },
    {
      title: 'New Tires & Free Flat Repair',
      subtitle: 'All major new tire brands via distributors + free flat tire plugs.',
      href: '/services/tires/',
    },
    {
      title: 'Muffler & Exhaust Repair',
      subtitle: 'Rusted pipes, loud mufflers, flex pipes & catalytic converter scans.',
      href: '/services/muffler-exhaust/',
    },
  ],
  faqHeading: 'Oil Change FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'How much is a standard or full synthetic oil change at PCS Automotive?',
      answer:
        'Standard Oil Changes are $50 and Full Synthetic Oil Changes are $75 for up to 5 quarts at 13920 Triskett Rd, including standard oil filter and fluid top-off. Any oil over 5 quarts is +$10 per additional quart. Specialty oil/filters, Ohio sales tax, environmental/shop-supply fees where applicable, and the 3% credit card surcharge (0% on debit, prepaid, cash, or Snap Loan invoices) are extra.',
    },
    {
      question: 'Do I need an appointment or can I drop off my car for an oil change?',
      answer:
        'Because our bays stay busy with full mechanical repairs, walk-ins are limited and drop-off is recommended. Call (216) 251-3130 Monday through Friday, 7:30 AM – 5:00 PM to let our front counter know you are bringing your vehicle in.',
    },
    {
      question: 'Should I choose full synthetic or conventional oil for Cleveland winters?',
      answer:
        'Full synthetic oil ($75 up to 5 qts) flows faster during sub-freezing Northeast Ohio winter startups, resists breakdown in stop-and-go city traffic, and is required by many modern turbocharged and high-mileage engines. We always follow your vehicle manufacturer’s oil viscosity and specification.',
    },
    {
      question: 'What free inspections or amenities are available at 13920 Triskett Rd?',
      answer:
        'At our 13920 Triskett Rd Mechanic Shop we offer free check-engine code scanning and initial inspections (extended electrical or teardown diagnostics quoted upfront), free air checks and free flat tire repair on repairable tread punctures (drop-off recommended), and Free Standard Bulb Replacement (standard incandescent/halogen bulbs only; excludes specialty LED/HID assemblies and bumper/housing removal).',
    },
    {
      question: 'What payment methods and warranty cover service at PCS Automotive?',
      answer:
        'We accept cash, debit cards, prepaid cards, major credit cards (3% credit card surcharge; 0% surcharge on debit cards, prepaid cards, cash, or Snap Loan financing invoices for qualifying $300+ repairs). Qualifying repairs are backed by our 12-month / 12,000-mile parts & labor warranty.',
    },
  ],
  schemaService: {
    name: 'Oil Change Service — Standard ($50) & Full Synthetic ($75)',
    serviceType: 'Oil Change',
    description:
      'Standard ($50) and Full Synthetic ($75) oil changes up to 5 quarts (+$10/qt over 5 quarts) with standard filter, fluid top-off, and multi-point inspection at 13920 Triskett Rd, Cleveland, OH 44111.',
    shop: 'autoRepair',
    offers: [
      {
        '@type': 'Offer',
        name: 'Standard Oil Change (Up to 5 Quarts)',
        price: '50.00',
        priceCurrency: 'USD',
        description:
          'Conventional oil, filter, and fluid top-off up to 5 quarts (+$10/qt over 5 qts; specialty filters/oil, tax & 3% CC fee extra).',
      },
      {
        '@type': 'Offer',
        name: 'Full Synthetic Oil Change (Up to 5 Quarts)',
        price: '75.00',
        priceCurrency: 'USD',
        description:
          'Full synthetic oil, filter, and fluid top-off up to 5 quarts (+$10/qt over 5 qts; specialty filters/oil, tax & 3% CC fee extra).',
      },
    ],
  },
};

export const brakeRepairPage: ServiceLandingData = {
  slug: 'brake-repair',
  route: '/services/brake-repair/',
  shop: 'autoRepair',
  title: 'Brake Repair Cleveland OH | $375/$475 Pads & Rotors | PCS',
  description:
    'Transparent brake repair at 13920 Triskett Rd, Cleveland 44111: $375/axle most cars, $475/axle most SUVs & trucks. 12-mo/12k-mi warranty & free loaners*.',
  breadcrumbName: 'Brake Repair',
  eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
  dropOffBadge: 'Walk-ins limited — drop-off recommended',
  h1Prefix: 'Brake Pads & Rotors in Cleveland — ',
  h1Accent: '$375 Cars / $475 SUVs & Trucks',
  heroLead:
    'Stop squealing, grinding, and shaking steering wheels with upfront per-axle disc brake pricing at 13920 Triskett Rd — backed by our 12-month / 12,000-mile warranty and free loaner vehicles* while your car is in our bays.',
  priceCards: [
    {
      label: 'Most Cars — Pads & Rotors',
      price: '$375 / axle',
      sublabel: 'Front or rear disc brakes • 1 set pads, 2 rotors & labor',
      featured: true,
    },
    {
      label: 'Most SUVs & Trucks — Pads & Rotors',
      price: '$475 / axle',
      sublabel: 'Front or rear disc brakes • 1 set pads, 2 rotors & labor',
      featured: true,
    },
  ],
  priceFootnote:
    'Standard front or rear disc brakes only. Excludes rear drums, 3/4-ton+/HD/commercial, Euro/luxury/performance systems, captive rotors, EPB service if applicable, calipers/lines/flush, OH tax & 3% CC fee (0% debit/cash/Snap Loan).',
  trustPills: [
    'Family-Owned Since 1990',
    '12-Mo / 12k-Mi Warranty',
    '4.5★ (289 Google Reviews)',
  ],
  directAnswerHeading: 'How Much Do Brake Pads and Rotors Cost in Cleveland at PCS Automotive?',
  directAnswerBody:
    'At PCS Automotive (13920 Triskett Rd, Cleveland, OH 44111), standard front or rear disc brake pads and rotors replacement is $375 per axle for most passenger cars and $475 per axle for most SUVs and trucks. Pricing includes one set of PCS-supplied brake pads, two rotors, and standard installation labor, backed by our 12-month / 12,000-mile parts and labor warranty against defects. Call (216) 251-3130 Mon–Fri 7:30 AM – 5:00 PM for an upfront inspection.',
  summaryRows: [
    { label: 'Most Passenger Cars', value: '$375 per axle (front or rear disc brakes)' },
    { label: 'Most SUVs & Light Trucks', value: '$475 per axle (front or rear disc brakes)' },
    { label: 'What Is Included', value: '1 set PCS-supplied brake pads, 2 rotors & standard labor' },
    { label: 'Warranty Coverage', value: '12-Month / 12,000-Mile parts & labor (defects; PCS parts)' },
    { label: 'Location & Direct Phone', value: '13920 Triskett Rd, Cleveland 44111 • (216) 251-3130' },
    { label: 'Loaners & Financing', value: 'Free loaner cars* & 13920 Snap Loan financing (0% CC fee)' },
  ],
  featuresEyebrow: 'Complete Brake System Diagnostics & Repair',
  featuresHeading: 'Honest Brake Service Built for Northeast Ohio Salt & Potholes',
  featuresIntro:
    'Cleveland winter road salt seizes slide pins, rusts brake lines, and warps rotors fast. We inspect the entire braking system and show you exactly what needs attention before turning a wrench.',
  features: [
    {
      title: 'Front & Rear Disc Brake Pads & Rotors',
      description:
        'Quality PCS-supplied brake pads and new rotors installed cleanly at $375/axle for most cars and $475/axle for most SUVs & trucks — eliminating vibration, noise, and long stopping distances.',
      badge: '$375 / $475 Axle',
    },
    {
      title: 'Calipers, Slide Pins & Hardware Inspection',
      description:
        'We inspect caliper pistons, brackets, and slide pins for Cleveland salt corrosion so new pads wear evenly. Any needed calipers, lines, or hardware are quoted upfront before work starts.',
      badge: 'Upfront Quotes',
    },
    {
      title: 'Brake Lines, Hoses & Fluid Service',
      description:
        'Rusted steel brake lines, soft pedals, and contaminated fluid are diagnosed accurately and repaired to safe factory hydraulic specs.',
    },
    {
      title: 'Rear Drum Brakes & Heavy-Duty Systems',
      description:
        'Drive a vehicle with rear brake shoes/drums, a 3/4-ton or commercial work truck, or an electronic parking brake? We service them all with clear written estimates under Ohio OAC 109:4-3-13.',
    },
    {
      title: 'Free Loaner Vehicles* Available',
      description:
        'Keep your workday moving while your brakes are repaired. Free loaners are first-come, first-served with active full-coverage insurance covering loaner use (no smoking/vaping; prompt return).',
      badge: 'Free Loaners*',
    },
    {
      title: '12-Month / 12,000-Mile Parts & Labor Warranty',
      description:
        'Every qualifying brake repair carries our 12-month / 12,000-mile warranty against parts or workmanship defects (normal pad/rotor wear excluded).',
      badge: '12-Mo / 12k-Mi',
    },
  ],
  termsHeading: 'Full Brake Pricing Fine Print & Exclusions',
  termsParagraphs: [
    '$375 per axle (most cars) and $475 per axle (most SUVs & trucks) applies to standard front or rear disc brakes only and includes 1 set of PCS-supplied brake pads, 2 rotors, and standard installation labor. Excludes rear drum brakes (shoes/drums/hardware), 3/4-ton, 1-ton & heavy-duty/commercial vehicles (2500/3500, F-250+, dually axles, box trucks), European/luxury/high-performance brake systems (Brembo/multi-piston calipers, slotted/drilled/two-piece rotors, electronic wear sensors where required), captive or hub-integrated rotors, and rear Electronic Parking Brake (EPB) scan-tool service/recalibration quoted if applicable.',
    'Calipers, brackets, seized slide pins, brake lines/hoses, parking brake shoes/cables, backing plates, wheel bearings, brake fluid flushes, and dealer-OEM upgrades are inspected and quoted separately before work begins under Ohio OAC 109:4-3-13. Includes 12-month / 12,000-mile warranty against defects (normal wear excluded). Excludes Ohio sales tax, shop/disposal fees where applicable, and 3% credit card surcharge (0% on debit cards, prepaid cards, cash, and Snap Loan financing invoices). Drop-off recommended.',
  ],
  relatedHeading: 'Related Mechanical Services at 13920 Triskett Rd',
  relatedLinks: [
    {
      title: 'Wheel Alignments ($150)',
      subtitle: 'Fix pulling and uneven tire wear — drop-off required Mon–Fri.',
      href: '/services/wheel-alignment/',
    },
    {
      title: 'New Tires & Free Flat Repair',
      subtitle: 'All major new tire brands via distributors + free tread puncture plugs.',
      href: '/services/tires/',
    },
    {
      title: 'Oil Changes ($50 / $75)',
      subtitle: 'Standard $50 and Full Synthetic $75 up to 5 quarts (+$10/qt over 5).',
      href: '/services/oil-change/',
    },
    {
      title: 'Muffler & Exhaust Repair',
      subtitle: 'Quiet loud exhaust leaks, rusted pipes & catalytic converter faults.',
      href: '/services/muffler-exhaust/',
    },
  ],
  faqHeading: 'Brake Repair FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'What is included in your $375 car and $475 SUV/truck brake service?',
      answer:
        'Our $375 per axle (most cars) and $475 per axle (most SUVs & trucks) standard disc brake service includes one set of PCS-supplied brake pads, two rotors, and standard installation labor on either the front or rear disc axle, backed by our 12-month / 12,000-mile warranty against defects.',
    },
    {
      question: 'Which vehicles or brake parts are excluded from the $375 / $475 axle pricing?',
      answer:
        'Standard per-axle pricing excludes rear drum brakes, 3/4-ton/1-ton/heavy-duty/commercial vehicles (2500/3500, F-250+, dually axles, box trucks), European/luxury/high-performance brake systems, captive hub-style rotors, rear Electronic Parking Brake (EPB) scan-tool service where required, and extra components such as calipers, brackets, seized slide pins, brake lines/hoses, wheel bearings, or brake fluid flushes — all of which are inspected and quoted upfront before work begins.',
    },
    {
      question: 'What are the warning signs that my brakes need inspection?',
      answer:
        'High-pitched squealing, metal-on-metal grinding, steering wheel or brake pedal pulsation when slowing down, pulling to one side, a spongy pedal, or a dashboard brake warning light are clear signs to call (216) 251-3130 for an inspection right away.',
    },
    {
      question: 'Are brake repairs covered by your 12-month / 12,000-mile warranty?',
      answer:
        'Yes. Qualifying brake repairs are covered by our 12-month / 12,000-mile parts and labor warranty against defects in parts or workmanship (whichever comes first). Normal brake wear is excluded.',
    },
    {
      question: 'Can I use a free loaner car or Snap Loan financing for brake repair?',
      answer:
        'Yes. Free loaner vehicles are available first-come, first-served while your vehicle is in our shop (active full-coverage insurance covering loaner use required; no smoking or vaping; prompt return when ready). Qualifying repairs ($300+ invoice) at 13920 Triskett Rd are also eligible for Snap Loan financing with 0% credit card surcharge on Snap Loan invoices.',
    },
  ],
  schemaService: {
    name: 'Brake Pads & Rotors Repair — $375 Most Cars / $475 Most SUVs & Trucks',
    serviceType: 'Brake Repair',
    description:
      'Front or rear disc brake pads and rotors replacement at 13920 Triskett Rd, Cleveland, OH 44111: $375 per axle for most cars and $475 per axle for most SUVs and trucks, backed by a 12-month / 12,000-mile warranty.',
    shop: 'autoRepair',
    offers: [
      {
        '@type': 'Offer',
        name: 'Brake Pads & Rotors — Most Cars (Per Axle)',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '375.00',
          priceCurrency: 'USD',
        },
        description:
          'Standard front or rear disc brake pads & rotors for most cars ($375/axle; exclusions, OH tax & 3% CC fee extra).',
      },
      {
        '@type': 'Offer',
        name: 'Brake Pads & Rotors — Most SUVs & Trucks (Per Axle)',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '475.00',
          priceCurrency: 'USD',
        },
        description:
          'Standard front or rear disc brake pads & rotors for most SUVs & trucks ($475/axle; exclusions, OH tax & 3% CC fee extra).',
      },
    ],
  },
};

export const mufflerExhaustPage: ServiceLandingData = {
  slug: 'muffler-exhaust',
  route: '/services/muffler-exhaust/',
  shop: 'autoRepair',
  title: 'Muffler & Exhaust Shop Cleveland OH | PCS Automotive 44111',
  description:
    'Honest muffler shop & exhaust repair at 13920 Triskett Rd, Cleveland 44111. Exhaust leaks, mufflers, pipes, catalytic converters & free check-engine scans.',
  breadcrumbName: 'Muffler & Exhaust',
  eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
  dropOffBadge: 'Walk-ins limited — drop-off recommended',
  h1Prefix: 'Muffler & Exhaust Repair in ',
  h1Accent: 'Cleveland, OH (West Park 44111)',
  heroLead:
    'Loud roaring exhaust, rusted-out pipes from Cleveland winter road salt, leaking flex pipes, or a P0420 catalytic converter check-engine light? Get an honest lift inspection, free check-engine scan, and straightforward repair at 13920 Triskett Rd.',
  priceCards: [
    {
      label: 'Check-Engine & Exhaust Inspection',
      price: 'FREE Scan',
      sublabel: 'Free initial check-engine code scan & written quote before repair',
      featured: true,
    },
    {
      label: 'Parts & Labor Coverage',
      price: '12-Mo / 12k-Mi',
      sublabel: 'Backed by our 12-month / 12,000-mile warranty on PCS-supplied parts',
      featured: true,
    },
  ],
  priceFootnote:
    'Free check-engine code scanning and initial inspections (extended electrical or teardown diagnostics, if needed, are quoted in advance). Written estimates provided before repair begins under Ohio OAC 109:4-3-13.',
  trustPills: [
    'Family-Owned Since 1990',
    'Free Check-Engine Scans',
    '4.5★ (289 Google Reviews)',
  ],
  directAnswerHeading: 'Where Can I Get Honest Muffler and Exhaust Repair in Cleveland, OH?',
  directAnswerBody:
    'PCS Automotive at 13920 Triskett Rd in Cleveland’s West Park (44111) repairs and replaces mufflers, rusted exhaust pipes, flex pipes, flanges, gaskets, hangers, and catalytic converter-back exhaust systems for cars, SUVs, trucks, and commercial vans. We include free check-engine code scanning for P0420 and oxygen-sensor lights, upfront written quotes before any work starts, a 12-month / 12,000-mile warranty on PCS-supplied parts, and free loaner cars*. Call (216) 251-3130 Mon–Fri 7:30 AM – 5:00 PM.',
  summaryRows: [
    { label: 'Core Exhaust Services', value: 'Mufflers, exhaust pipes, flex pipes, welded repairs & converters' },
    { label: 'Check-Engine Diagnostics', value: 'FREE initial code scan (P0420, O2 sensors, exhaust faults)' },
    { label: 'Estimates & Pricing', value: 'Upfront written quote on lift before repair (OAC 109:4-3-13)' },
    { label: 'Location & Direct Phone', value: '13920 Triskett Rd, Cleveland 44111 • (216) 251-3130' },
    { label: 'Warranty Coverage', value: '12-Month / 12,000-Mile parts & labor (PCS-supplied parts)' },
    { label: 'Loaners & Financing', value: 'Free loaner cars* & 13920 Snap Loan financing (0% CC fee)' },
  ],
  featuresEyebrow: 'Problem-to-Fix Exhaust & Muffler Service',
  featuresHeading: 'Stopping Loud Leaks, Salt Corrosion & Exhaust Fumes',
  featuresIntro:
    'Northeast Ohio liquid road brine destroys thin exhaust flanges, flex joints, and muffler seams faster than almost any part on your car. We repair what is fixable and replace only what is unsafe.',
  features: [
    {
      title: 'Muffler Replacement & Quiet Exhaust Restoration',
      description:
        'Rusted-through mufflers, broken baffles, and loud droning repaired cleanly so your vehicle runs quietly and passes inspections without paying for unnecessary full-system upsells.',
      badge: 'Mufflers',
    },
    {
      title: 'Exhaust Pipe, Flange & Welded Exhaust Repair',
      description:
        'Salt-rotted exhaust sections, snapped pipe joints, rattling heat shields, and broken hangers repaired or replaced with properly fitted piping and hardware.',
      badge: 'Pipe & Weld Repair',
    },
    {
      title: 'Flex Pipe & Exhaust Leak Diagnostics',
      description:
        'Hissing or loud acceleration from a torn front flex pipe or leaking manifold gasket diagnosed safely to prevent exhaust fumes from reaching the cabin.',
      badge: 'Leak Repair',
    },
    {
      title: 'Catalytic Converter & O2 Sensor Diagnostics',
      description:
        'Check-engine light showing P0420 or oxygen sensor codes? We start with a free check-engine scan and pinpoint whether you have an exhaust leak, failed sensor, or clogged catalytic converter.',
      badge: 'Free Code Scan',
    },
    {
      title: 'Domestic, Import & Commercial Vans / Trucks',
      description:
        'From daily commuter sedans and family SUVs to box trucks, work vans, and wheelchair-lift vehicles — our 13920 Triskett Rd bays handle everyday and commercial exhaust systems.',
    },
    {
      title: 'Free Loaner Cars* & Upfront Written Quotes',
      description:
        'We inspect your exhaust on the lift, give you a clear quote before turning a wrench, and offer first-come, first-served free loaner vehicles* while repairs are completed.',
      badge: 'Free Loaners*',
    },
  ],
  termsHeading: 'Exhaust Diagnostics, Estimates, Warranty & Payment Terms',
  termsParagraphs: [
    'Initial check-engine code scanning and visual exhaust inspections are free at 13920 Triskett Rd (extended electrical or teardown diagnostics, if needed, are quoted in advance). Under Ohio Motor Vehicle Repairs Rule OAC 109:4-3-13, you receive an upfront written or oral estimate for repairs over $50 and approve work before it begins.',
    'Qualifying muffler and exhaust repairs carry our 12-month / 12,000-mile parts and labor warranty. All repair totals exclude applicable Ohio sales tax and a 3% credit card surcharge (0% surcharge on debit cards, prepaid cards, cash, and Snap Loan financing invoices for qualifying $300+ repairs). Walk-ins are limited — drop-off is recommended.',
  ],
  relatedHeading: 'Other Mechanic Services at 13920 Triskett Rd',
  relatedLinks: [
    {
      title: 'Brake Pads & Rotors ($375 / $475)',
      subtitle: 'Front or rear disc brake replacement with 12-mo/12k-mi warranty.',
      href: '/services/brake-repair/',
    },
    {
      title: 'Wheel Alignments ($150)',
      subtitle: 'Precision wheel alignments & suspension inspection (drop-off required).',
      href: '/services/wheel-alignment/',
    },
    {
      title: 'Oil Changes ($50 / $75)',
      subtitle: 'Standard $50 and Full Synthetic $75 up to 5 quarts (+$10/qt over 5).',
      href: '/services/oil-change/',
    },
    {
      title: 'New Tires & Free Flat Repair',
      subtitle: 'All major new tire brands via distributors + free flat tire plugs.',
      href: '/services/tires/',
    },
  ],
  faqHeading: 'Muffler & Exhaust FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'Why is my muffler or exhaust suddenly so loud in Cleveland?',
      answer:
        'Northeast Ohio winter road salt and moisture rapidly corrode exhaust flanges, flex pipes, muffler seams, and mid-pipes. A small crack or broken hanger can quickly split open into a loud roar. Call (216) 251-3130 to have our 13920 Triskett Rd technicians inspect it on the lift safely.',
    },
    {
      question: 'Do you offer free check-engine scans for P0420 or catalytic converter lights?',
      answer:
        'Yes. Check-engine code scanning and initial inspections are free at 13920 Triskett Rd. Because an exhaust leak or bad oxygen sensor can sometimes mimic a catalytic converter code, we check the root cause first; extended electrical or teardown diagnostics, if required, are always quoted before work starts.',
    },
    {
      question: 'Can you repair a leaking exhaust pipe or flex pipe instead of replacing the whole system?',
      answer:
        'Often yes. When the surrounding exhaust tubing is still solid, replacing a failed flex pipe, flange, gasket, or muffler section can restore quiet, safe operation without replacing the entire exhaust system. We inspect the full underside and give you an honest upfront quote.',
    },
    {
      question: 'How long does muffler or exhaust repair take, and should I drop off my vehicle?',
      answer:
        'Many muffler, flex-pipe, and pipe repairs can be completed the same business day once parts are confirmed, though rusted hardware or specialty catalytic converters can take longer. Because our bays stay busy, walk-ins are limited and drop-off is recommended — call (216) 251-3130 Mon–Fri 7:30 AM – 5:00 PM.',
    },
    {
      question: 'What warranty and financing options cover muffler and exhaust repairs?',
      answer:
        'Qualifying muffler and exhaust repairs are backed by our 12-month / 12,000-mile parts and labor warranty. For unexpected repairs ($300+ invoice), flexible Snap Loan financing is available at 13920 Triskett Rd with 0% credit card surcharge on Snap Loan invoices.',
    },
  ],
  schemaService: {
    name: 'Muffler & Exhaust Repair Service',
    serviceType: 'Muffler and Exhaust Repair',
    description:
      'Muffler replacement, exhaust leak repair, rusted pipe and flex-pipe repair, welded exhaust work, catalytic converter diagnostics, and free check-engine scans at 13920 Triskett Rd, Cleveland, OH 44111.',
    shop: 'autoRepair',
    offers: [
      {
        '@type': 'Offer',
        name: 'Free Check-Engine Diagnostics for Exhaust & Catalytic Codes',
        price: '0.00',
        priceCurrency: 'USD',
        description:
          'Free initial check-engine scan and exhaust inspection; extended electrical or teardown diagnostics quoted upfront.',
      },
      {
        '@type': 'Offer',
        name: 'Muffler, Exhaust Pipe, Flex Pipe & Catalytic Converter Repair',
        description:
          'Upfront written estimates under Ohio OAC 109:4-3-13 and 12-month / 12,000-mile parts & labor warranty on PCS-supplied parts.',
      },
    ],
  },
};

export const wheelAlignmentPage: ServiceLandingData = {
  slug: 'wheel-alignment',
  route: '/services/wheel-alignment/',
  shop: 'autoRepair',
  title: 'Wheel Alignment Cleveland OH — $150 Drop-Off | PCS Automotive',
  description:
    '$150 wheel alignment for most cars, SUVs & light trucks at 13920 Triskett Rd, Cleveland 44111. Drop-off required Mon–Fri. Steering & suspension checks.',
  breadcrumbName: 'Wheel Alignments',
  eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
  dropOffBadge: 'Drop-off required (walk-in waits not available)',
  h1Prefix: 'Wheel Alignments in Cleveland, OH — ',
  h1Accent: '$150 (Drop-Off Required)',
  heroLead:
    'Cleveland potholes knock steering wheels off-center and chew through brand-new tires fast. Schedule a $150 drop-off wheel alignment and thorough steering & suspension check at 13920 Triskett Rd.',
  priceCards: [
    {
      label: 'Standard Wheel Alignment',
      price: '$150',
      sublabel: 'Most passenger cars, SUVs & light-duty trucks',
      featured: true,
    },
    {
      label: 'Scheduling Requirement',
      price: 'Drop-Off Only',
      sublabel: 'Mon–Fri 7:30 AM – 5:00 PM • Walk-in waits not available',
      featured: true,
    },
  ],
  priceFootnote:
    'Requires sound steering & suspension components. Worn/seized suspension parts, 3/4-ton+/HD/lifted vehicles, specialty shim kits, ADAS recalibration, OH tax & 3% CC fee extra (0% debit/cash/Snap Loan).',
  trustPills: [
    'Family-Owned Since 1990',
    '12-Mo / 12k-Mi Warranty',
    '4.5★ (289 Google Reviews)',
  ],
  directAnswerHeading: 'How Much Is a Wheel Alignment at PCS Automotive in Cleveland?',
  directAnswerBody:
    'Wheel alignments at PCS Automotive (13920 Triskett Rd, Cleveland, OH 44111) are $150 for most passenger cars, SUVs, and light-duty trucks. Drop-off is required Monday through Friday (7:30 AM – 5:00 PM); walk-in waits are not available. Proper alignment requires sound steering and suspension components — worn tie rods, ball joints, control arms, wheel bearings, seized adjusters, heavy-duty/lifted suspensions, or ADAS steering-angle recalibration are inspected and quoted separately before work begins. Call (216) 251-3130.',
  summaryRows: [
    { label: 'Alignment Pricing', value: '$150 (most passenger cars, SUVs & light-duty trucks)' },
    { label: 'Drop-Off Requirement', value: 'Drop-off required — walk-in waits are not available' },
    { label: 'Pre-Alignment Check', value: 'Tie rods, ball joints, control arms, bearings & adjusters' },
    { label: 'Location & Direct Phone', value: '13920 Triskett Rd, Cleveland 44111 • (216) 251-3130' },
    { label: 'Pair With New Tires', value: 'New tires & $150 alignment handled under one roof' },
    { label: 'Payment Terms', value: '0% fee on debit, prepaid, cash & Snap Loan • 3% CC surcharge' },
  ],
  featuresEyebrow: 'Straight Tracking & Longer Tire Life',
  featuresHeading: 'Why Thorough Steering Inspection Matters Before Alignment',
  featuresIntro:
    'Aligning a car over loose tie rods or worn ball joints wastes your money because the angles shift right back out on the first pothole. We check every front-end component first.',
  features: [
    {
      title: 'Precision Camber, Caster & Toe Adjustment',
      description:
        'Restores straight steering-wheel tracking, stops pulling left or right, and protects your tire tread from rapid inside or outside edge wear.',
      badge: '$150 Standard',
    },
    {
      title: 'Dedicated Drop-Off Scheduling',
      description:
        'Because seized Cleveland salt-belt adjusters and pre-alignment suspension checks cannot be rushed, drop-off is required Mon–Fri 7:30 AM – 5:00 PM (no walk-in waits).',
      badge: 'Drop-Off Required',
    },
    {
      title: 'Steering & Suspension Safety Check',
      description:
        'We inspect tie rod ends, ball joints, control arm bushings, struts, shocks, and hub bearings first — quoting any worn parts transparently before performing alignment.',
      badge: 'Safety First',
    },
    {
      title: 'Shocks, Struts, CV Axles & Hub Bearings',
      description:
        'If Cleveland winter potholes bent a strut, wore out a ball joint, or damaged a wheel bearing, our 13920 Triskett Rd mechanics handle the suspension repair and alignment in one stop.',
    },
    {
      title: 'Pair With New Tires or Brake Service',
      description:
        'Installing a fresh set of new tires or replacing worn brakes? Combining services during the same drop-off saves you a second trip and protects your new tire investment.',
    },
    {
      title: 'Free Loaner Vehicles* While Dropped Off',
      description:
        'Need a ride while your car is dropped off? First-come, first-served free loaner vehicles* are available with active full-coverage insurance covering loaner use (no smoking/vaping; prompt return).',
      badge: 'Free Loaners*',
    },
  ],
  termsHeading: 'Full Wheel Alignment Policy & Exclusions',
  termsParagraphs: [
    '$150 wheel alignment pricing applies to most passenger cars, SUVs, and light-duty trucks and requires drop-off (walk-in waits are not available). Alignment requires sound steering and suspension components so adjustments hold accurately.',
    'Worn or loose tie rods, ball joints, control arms, wheel bearings, severely rusted or seized alignment adjusters or camber bolts, 3/4-ton+/heavy-duty/commercial or lifted/modified suspensions, specialty camber/caster shim kits, and ADAS steering-angle recalibration are inspected and quoted separately before work begins under Ohio OAC 109:4-3-13. Excludes Ohio sales tax, environmental/shop-supply fees where applicable, and 3% credit card surcharge (0% debit, prepaid, cash, or Snap Loan financing invoices).',
  ],
  relatedHeading: 'Pair Your Alignment With These 13920 Services',
  relatedLinks: [
    {
      title: 'New Tires & Free Flat Repair',
      subtitle: 'All major new tire brands via distributors + free air & flat tire repair.',
      href: '/services/tires/',
    },
    {
      title: 'Brake Pads & Rotors ($375 / $475)',
      subtitle: 'Front or rear disc brake replacement with 12-mo/12k-mi warranty.',
      href: '/services/brake-repair/',
    },
    {
      title: 'Oil Changes ($50 / $75)',
      subtitle: 'Standard $50 and Full Synthetic $75 up to 5 quarts (+$10/qt over 5).',
      href: '/services/oil-change/',
    },
    {
      title: 'Muffler & Exhaust Repair',
      subtitle: 'Exhaust leaks, mufflers, flex pipes & free check-engine scans.',
      href: '/services/muffler-exhaust/',
    },
  ],
  faqHeading: 'Wheel Alignment FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'Why is drop-off required for your $150 wheel alignment?',
      answer:
        'Proper alignments in Northeast Ohio take careful rack setup, thorough steering and suspension inspection, and extra time when salt-belt adjusters are tight. Dropping off your vehicle Monday through Friday (7:30 AM – 5:00 PM) ensures our technicians do the job right without rushing; walk-in waits are not available.',
    },
    {
      question: 'What are the signs my car needs a wheel alignment after hitting Cleveland potholes?',
      answer:
        'Common signs include the steering wheel sitting crooked when driving straight, the vehicle pulling left or right, uneven or feathered tire tread wear, squealing tires on turns, or steering that feels loose after a hard pothole or curb impact.',
    },
    {
      question: 'What happens if my tie rods, ball joints, or suspension parts are worn?',
      answer:
        'An alignment cannot hold accurately over loose or worn steering and suspension parts. If our inspection finds worn tie rods, ball joints, control arms, wheel bearings, or severely seized adjusters/camber bolts, we call you with an upfront quote before doing any work (Ohio OAC 109:4-3-13).',
    },
    {
      question: 'Are heavy-duty trucks, lifted vehicles, or ADAS calibrations included in the $150 price?',
      answer:
        'No. The $150 rate applies to most standard passenger cars, SUVs, and light-duty trucks. 3/4-ton+/heavy-duty/commercial vehicles, lifted or modified suspensions, specialty camber/caster shim kits, and ADAS steering-angle recalibration are inspected and quoted separately before work begins.',
    },
    {
      question: 'Should I get a wheel alignment when installing new tires, and are loaner cars available?',
      answer:
        'Yes — pairing a wheel alignment with new tires helps prevent premature uneven tread wear from day one. Free loaner vehicles are available first-come, first-served while your vehicle is dropped off (active full-coverage insurance covering loaner use required; no smoking/vaping; prompt return when ready).',
    },
  ],
  schemaService: {
    name: 'Wheel Alignment Service — $150 (Drop-Off Required)',
    serviceType: 'Wheel Alignment',
    description:
      '$150 wheel alignment for most passenger cars, SUVs, and light-duty trucks at 13920 Triskett Rd, Cleveland, OH 44111. Drop-off required Mon–Fri 7:30 AM – 5:00 PM; steering and suspension inspected before adjustment.',
    shop: 'autoRepair',
    offers: [
      {
        '@type': 'Offer',
        name: 'Standard Wheel Alignment (Drop-Off Required)',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '150.00',
          priceCurrency: 'USD',
        },
        description:
          '$150 wheel alignment for most cars, SUVs & light trucks (drop-off required; exclusions, worn suspension parts, ADAS calibration, OH tax & 3% CC fee extra).',
      },
    ],
  },
};

export const tiresPage: ServiceLandingData = {
  slug: 'tires',
  route: '/services/tires/',
  shop: 'autoRepair',
  title: 'New Tires & Free Flat Tire Repair Cleveland | PCS Automotive',
  description:
    'New tires from all major brands via distributors at 13920 Triskett Rd, Cleveland 44111 — plus FREE air checks & FREE flat tire repair. New tires only.',
  breadcrumbName: 'Tires & Flat Repair',
  eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
  dropOffBadge: 'Walk-ins limited — drop-off recommended',
  h1Prefix: 'New Tire Sales, Installation & ',
  h1Accent: 'Free Flat Tire Repair in Cleveland',
  heroLead:
    'Order new tires from all major brands through our wholesale distributors — plus get FREE air checks and FREE flat tire repair on repairable tread punctures right here at 13920 Triskett Rd. New tires only (no used tires, no mobile tire service).',
  priceCards: [
    {
      label: 'Air Checks & Flat Tire Repair',
      price: 'FREE',
      sublabel: 'Repairable tread punctures plugged (+ remount on rim if needed)',
      featured: true,
    },
    {
      label: 'New Tire Sales & Installation',
      price: 'All Major Brands',
      sublabel: 'Ordered fresh via distributors • New tires only (no used tires)',
      featured: true,
    },
  ],
  priceFootnote:
    'New tires only — no used tires and no mobile tire service. Free flat tire repair covers repairable tread punctures (excludes sidewall damage or unsafe tires). Because pulling a wheel requires an open bay, drop-off is recommended.',
  trustPills: [
    'Family-Owned Since 1990',
    'Free Air & Flat Repair',
    '4.5★ (289 Google Reviews)',
  ],
  directAnswerHeading: 'Does PCS Automotive Sell New Tires and Offer Free Flat Tire Repair?',
  directAnswerBody:
    'Yes. At 13920 Triskett Rd in Cleveland, OH 44111, PCS Automotive offers New Tire Sales & Installation across all major tire brands ordered via distributors (new tires only — no used tires and no mobile tire service), including mounting, balancing, and rotations. We also provide FREE air checks and FREE flat tire repair (plugging repairable tread punctures, and remounting on the rim if needed). Drop-off is recommended since pulling a wheel requires an open bay. Call (216) 251-3130.',
  summaryRows: [
    { label: 'New Tire Sales', value: 'All major brands ordered via distributors (new tires only)' },
    { label: 'Flat Tire Repair & Air', value: 'FREE air checks & FREE tread-puncture repair (drop-off rec.)' },
    { label: 'Installation Services', value: 'Mounting, computer spin balancing, valve stems & rotations' },
    { label: 'Important Exclusions', value: 'No used tires • No mobile tire service • No unsafe sidewalls' },
    { label: 'Location & Direct Phone', value: '13920 Triskett Rd, Cleveland 44111 • (216) 251-3130' },
    { label: 'Pair & Finance Options', value: '$150 wheel alignment & 13920 Snap Loan financing (0% CC fee)' },
  ],
  featuresEyebrow: 'Complete Tire Care at 13920 Triskett Rd',
  featuresHeading: 'Honest New Tire Guidance & Free Flat Repair for West Side Drivers',
  featuresIntro:
    'We are an independent Cleveland shop — not locked into pushing one brand — so we help you match the right all-season, touring, winter, or light-truck tire to your vehicle and budget.',
  features: [
    {
      title: 'New Tire Sales & Installation — All Major Brands',
      description:
        'We order fresh new tires across all major brands through our wholesale distributors for cars, crossovers, SUVs, pickup trucks, and commercial vans — no single-brand quotas and no old warehouse stock.',
      badge: 'New Tires Only',
    },
    {
      title: 'Free Air Checks & Free Flat Tire Repair',
      description:
        'Nail or screw in the tread? We offer FREE air checks and FREE flat tire repair — plugging repairable tread punctures, and if needed we will even remount the tire on the rim. Drop-off recommended.',
      badge: '100% Free',
    },
    {
      title: 'Mounting, Spin Balancing & Rotations',
      description:
        'Smooth highway rides with precision mounting, wheel balancing, and scheduled tire rotations to maximize tread mileage across every season.',
    },
    {
      title: 'TPMS Valve & Slow-Leak Rim Corrosion Cleanup',
      description:
        'Cleveland road salt frequently corrodes alloy wheel beads and causes slow winter leaks. We inspect rim beads and tire pressure sensors to stop recurring low-pressure lights.',
    },
    {
      title: 'Pair New Tires With a $150 Wheel Alignment',
      description:
        'Protect your new tire investment with a $150 drop-off wheel alignment and steering/suspension check in the very same shop at 13920 Triskett Rd.',
      badge: '$150 Alignment',
    },
    {
      title: '13920 Snap Loan Financing for New Tire Sets',
      description:
        'Need four new tires unexpectedly? Qualifying invoices ($300+) at 13920 Triskett Rd can use Snap Loan financing with 0% credit card surcharge on Snap invoices.',
      badge: '13920 Financing',
    },
  ],
  termsHeading: 'Tire Sales, Free Flat Repair & Shop Policy Details',
  termsParagraphs: [
    'PCS Automotive provides New Tire Sales & Installation — all major brands ordered via distributors (new tires only; we do not sell used tires and do not offer mobile tire service). Call (216) 251-3130 with your tire size (printed on your sidewall, e.g., 225/65R17) for an upfront out-the-door quote including mounting and balancing.',
    'Free Air Checks and Free Flat Tire Repair cover plugging repairable tread punctures (and remounting on the rim if needed). Sidewall punctures, shoulder damage, run-flat damage, or worn-out unsafe tires cannot be safely repaired and are excluded. Because pulling a wheel requires an open bay and our bays stay busy, drop-off is recommended. Excludes applicable Ohio sales tax, tire disposal fees where applicable, and 3% credit card surcharge (0% debit, prepaid, cash, or Snap Loan invoices).',
  ],
  relatedHeading: 'Related Mechanical Services at 13920 Triskett Rd',
  relatedLinks: [
    {
      title: 'Wheel Alignments ($150)',
      subtitle: 'Protect your new tires from uneven wear — drop-off required Mon–Fri.',
      href: '/services/wheel-alignment/',
    },
    {
      title: 'Brake Pads & Rotors ($375 / $475)',
      subtitle: 'Front or rear disc brake replacement with 12-mo/12k-mi warranty.',
      href: '/services/brake-repair/',
    },
    {
      title: 'Oil Changes ($50 / $75)',
      subtitle: 'Standard $50 and Full Synthetic $75 up to 5 quarts (+$10/qt over 5).',
      href: '/services/oil-change/',
    },
    {
      title: 'Muffler & Exhaust Repair',
      subtitle: 'Exhaust leaks, mufflers, flex pipes & free check-engine scans.',
      href: '/services/muffler-exhaust/',
    },
  ],
  faqHeading: 'New Tires & Flat Repair FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'What tire brands can PCS Automotive order and install?',
      answer:
        'We offer New Tire Sales & Installation across all major tire brands ordered via our wholesale distributors for cars, SUVs, light trucks, and commercial vans. Because we are an independent shop without single-brand exclusivity, we quote the options that best fit your vehicle and driving needs.',
    },
    {
      question: 'Do you sell used tires or offer mobile tire service?',
      answer:
        'No. For customer safety and reliability, PCS Automotive sells new tires only — we do not sell used tires and we do not provide mobile or roadside tire service. All tire sales, mounting, balancing, and flat repairs are performed in our staffed bays at 13920 Triskett Rd.',
    },
    {
      question: 'What is covered by your Free Air Checks and Free Flat Tire Repair?',
      answer:
        'We provide free air checks and free flat tire repair for repairable tread punctures (plugging the puncture — and remounting the tire on the rim if needed). Sidewall damage, punctures too close to the tire shoulder, or unsafe worn tires cannot be safely repaired and are excluded.',
    },
    {
      question: 'Do I need to drop off my vehicle for flat tire repair or new tire installation?',
      answer:
        'Because pulling a wheel requires an open bay and our bays stay busy with scheduled mechanical work, walk-ins are limited and drop-off is recommended. Call (216) 251-3130 Mon–Fri 7:30 AM – 5:00 PM to confirm tire sizing, distributor delivery timing, and drop-off.',
    },
    {
      question: 'Can I pair new tires with a wheel alignment or finance a new set at 13920 Triskett Rd?',
      answer:
        'Yes. You can pair your new tires with a $150 drop-off wheel alignment during the same visit, and qualifying invoices ($300+) at 13920 Triskett Rd are eligible for Snap Loan financing with 0% credit card surcharge on Snap Loan invoices.',
    },
  ],
  schemaService: {
    name: 'New Tire Sales, Installation & Free Flat Tire Repair',
    serviceType: 'Tire Sales and Repair',
    description:
      'New Tire Sales & Installation — all major brands ordered via distributors (new tires only; no used tires, no mobile tire service), plus mounting, balancing, rotations, free air checks, and free flat tire repair at 13920 Triskett Rd, Cleveland, OH 44111.',
    shop: 'autoRepair',
    offers: [
      {
        '@type': 'Offer',
        name: 'Free Air Checks & Free Flat Tire Repair',
        price: '0.00',
        priceCurrency: 'USD',
        description:
          'Free air checks and flat tire repair for repairable tread punctures at 13920 Triskett Rd (drop-off recommended).',
      },
      {
        '@type': 'Offer',
        name: 'New Tire Sales & Installation (All Major Brands)',
        description:
          'All major new tire brands ordered via distributors with mounting, balancing, and rotations (new tires only).',
      },
    ],
  },
};

export const collisionRepairPage: ServiceLandingData = {
  slug: 'collision-repair',
  route: '/auto-body/collision-repair/',
  shop: 'autoBody',
  title: 'Collision Repair & Frame Shop Cleveland OH | PCS Auto Body',
  description:
    '4.8★ collision center & frame shop at 13801 Triskett Rd, Cleveland 44111. All major insurance welcome, Ohio Right to Choose, free estimates & loaner cars*.',
  breadcrumbName: 'Collision Repair',
  eyebrow: 'PCS Auto Body • 13801 Triskett Rd',
  dropOffBadge: 'All Major Insurance Welcome • Free Estimates',
  h1Prefix: 'Collision Repair, ',
  h1Accent: 'Frame Straightening & Paint',
  h1Suffix: ' in Cleveland, OH',
  heroLead:
    'Dedicated West Park collision center and in-house structural frame shop at 13801 Triskett Rd. Under Ohio law, you choose your own body shop — bring your vehicle to PCS Auto Body for free estimates, factory-matched paint, direct insurance coordination, and free loaner cars*.',
  priceCards: [
    {
      label: 'Collision Estimates & Inspections',
      price: 'FREE',
      sublabel: 'No-obligation written estimates • Insurance or out-of-pocket',
      featured: true,
    },
    {
      label: 'Loaner Vehicles While in Shop',
      price: 'FREE Loaners*',
      sublabel: 'First-come, first-served • Active full-coverage insurance req.',
      featured: true,
    },
  ],
  priceFootnote:
    'Free estimates Mon–Fri 7:30 AM – 5:00 PM. *Loaners first-come, first-served with active full-coverage insurance covering loaner use (PCS Automotive is not responsible for insurance); no smoking/vaping; prompt return when ready.',
  trustPills: [
    'Family-Owned Since 1990',
    'Ohio Right to Choose (OAC 3901-1-54)',
    '4.8★ (160+ Google Reviews)',
  ],
  directAnswerHeading: 'Do I Have to Use My Insurance Company’s Preferred Body Shop in Ohio?',
  directAnswerBody:
    'No. Under Ohio law (OAC 3901-1-54), you always have the right to choose any licensed collision repair facility you trust. PCS Auto Body Shop at 13801 Triskett Rd, Cleveland, OH 44111 works directly with all major insurance carriers, provides free insurance-independent estimates, operates an in-house structural frame shop and color-matched paint booth for all makes and models, and offers free loaner cars*. Call (216) 251-4242 Mon–Fri 7:30 AM – 5:00 PM.',
  summaryRows: [
    { label: 'Core Body Capabilities', value: 'Collision repair, structural frame shop, paint & bumper repair' },
    { label: 'Insurance Coordination', value: 'All major insurers welcome • Ohio Right to Choose (OAC 3901-1-54)' },
    { label: 'Estimates & Inspections', value: 'FREE written collision estimates (insurance & customer-pay)' },
    { label: 'Location & Direct Phone', value: '13801 Triskett Rd, Cleveland 44111 • (216) 251-4242' },
    { label: 'Loaner Availability', value: 'Free loaner cars* (first-come, first-served; full coverage req.)' },
    { label: 'Statutory Compliance', value: 'Transparent billing under ORC § 2913.47 & Ohio SB 306 (R.C. 1345.82)' },
  ],
  featuresEyebrow: 'Complete Collision & Frame Restoration',
  featuresHeading: 'Dedicated 13801 Triskett Rd Collision Center — All Makes & Models',
  featuresIntro:
    'From minor fender benders and bumper scuffs to major unibody and frame accidents, our staffed body technicians restore fit, finish, and structural safety without dragging repairs out for months.',
  features: [
    {
      title: 'Full Structural Frame Shop',
      description:
        'Dedicated in-house frame straightening and precision structural alignment right at 13801 Triskett Rd to bring damaged unibody and full-frame vehicles back to factory safety specs.',
      badge: 'In-House Frame Shop',
    },
    {
      title: 'Factory-Matched Auto Body Paint & Blending',
      description:
        'Precision color matching, multi-stage refinishing, seamless panel blending, and durable clear-coat protection across domestic, import, and European vehicles.',
      badge: 'Color-Matched Paint',
    },
    {
      title: 'Bumper, Fender, Door & Panel Restoration',
      description:
        'Dent repair, bumper replacements, quarter panels, hoods, mirrors, and trim restored cleanly — whether billed through insurance or paid directly out of pocket.',
    },
    {
      title: 'Insurance-Independent Estimates & Direct Adjuster Work',
      description:
        'We write thorough, transparent estimates based on what your vehicle truly needs — never cutting corners to hit an insurer quota — and coordinate directly with adjusters on supplements and approvals.',
      badge: 'Free Estimates',
    },
    {
      title: 'Free Loaner Vehicles* While in Our Shop',
      description:
        'Even if your insurance policy does not carry rental coverage, our free loaner cars* help keep your family and work schedule moving (first-come, first-served; full-coverage insurance covering loaner use required).',
      badge: 'Free Loaners*',
    },
    {
      title: 'Ohio SB 306 (R.C. 1345.82) Transparent Billing',
      description:
        'We follow Ohio’s statutory collision standards strictly: standard shop rates, zero Assignments of Benefits or Powers of Attorney required, prompt insurer inspection access, and clear communication.',
      badge: 'Ohio SB 306',
    },
  ],
  termsHeading: 'Ohio Right to Choose, SB 306 Compliance & Undrivable Vehicle Drop-Off',
  termsParagraphs: [
    'Under Ohio OAC 3901-1-54, you have the legal right to choose any licensed collision shop regardless of which facility an insurer suggests. Consistent with Ohio law (including ORC § 2913.47 and Ohio SB 306 / R.C. 1345.82), PCS Auto Body Shop bills insurance and customer-pay repairs transparently at standard shop rates, does not require Assignments of Benefits, Claims, or Powers of Attorney, provides prompt insurer inspection access during business hours, and ceases storage charges upon official total-loss notification.',
    'If your vehicle is not drivable after an accident, we offer an independent third-party referral to Kufner Towing Inc. — (216) 529-3320 (24/7, 3775 Ridge Rd, Cleveland, OH 44144). Customers call and pay Kufner Towing Inc. directly or coordinate delivery with our shop during business hours (Mon–Fri 7:30 AM – 5:00 PM) at 13801 Triskett Rd, and an after-hours night drop-box / key drop is also available (PCS Automotive does not provide company-operated or complimentary towing). Call (216) 251-4242 ahead of time so our team is ready. Payment options include cash, debit cards, prepaid cards (0% fee), major credit cards (3% credit card surcharge), and insurance claim checks.',
  ],
  relatedHeading: 'Other Services at PCS Auto Body (13801 Triskett Rd)',
  relatedLinks: [
    {
      title: 'Ohio Right to Choose & Insurance Guide',
      subtitle: 'Plain-English OAC 3901-1-54, parts disclosure & SB 306 claim rights.',
      href: '/auto-body/ohio-right-to-choose-insurance/',
    },
    {
      title: 'Ohio Road-Salt Undercoating ($800+ Cars)',
      subtitle: 'Shield frames, rockers & brake lines from harsh Northeast Ohio salt.',
      href: '/auto-body/undercoating/',
    },
    {
      title: 'Inside & Outside Detailing (From $250)',
      subtitle: 'Full interior & exterior deep clean for cars ($250+) and trucks/SUVs ($350–$500).',
      href: '/auto-body/detailing/',
    },
    {
      title: 'PCS Auto Body Shop Overview',
      subtitle: 'Explore our 4-step collision process, shop photos, and 13801 Triskett Rd details.',
      href: '/auto-body/',
    },
  ],
  faqHeading: 'Collision Repair & Insurance FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'Do I have to use the collision shop my insurance company recommends in Ohio?',
      answer:
        'No. Under Ohio law (OAC 3901-1-54), you have the right to choose any licensed collision repair facility you trust. Bring your vehicle directly to PCS Auto Body Shop at 13801 Triskett Rd and we will coordinate estimates and approvals directly with your insurance adjuster.',
    },
    {
      question: 'Are collision repair estimates and inspections really free?',
      answer:
        'Yes. All visual collision estimates and damage inspections at 13801 Triskett Rd are 100% free with zero obligation, whether you are filing an insurance claim or paying out of pocket. Call (216) 251-4242 or stop by Monday through Friday, 7:30 AM – 5:00 PM.',
    },
    {
      question: 'Do you have an in-house structural frame shop and factory paint matching?',
      answer:
        'Yes. Our 13801 Triskett Rd facility includes a full structural frame shop and color-matched auto body paint refinishing for domestic, import, and European vehicles so frame, body, and paint work happen cleanly under one roof.',
    },
    {
      question: 'How do free loaner vehicles work while my car is in for collision repair?',
      answer:
        'Free loaner vehicles are available on a first-come, first-served basis while your vehicle is in our shop — even if your policy lacks rental coverage. You must carry active full-coverage insurance that covers driving a loaner vehicle (PCS Automotive is not responsible for insurance), smoking and vaping are strictly prohibited, and the loaner must be returned promptly when your vehicle is ready.',
    },
    {
      question: 'What should I do if my car is not drivable after an accident?',
      answer:
        'Call (216) 251-4242 during business hours (Mon–Fri 7:30 AM – 5:00 PM) to coordinate delivery to 13801 Triskett Rd, Cleveland, OH 44111, or use our after-hours night drop-box / key drop. For towing, we provide an independent third-party referral to Kufner Towing Inc. — (216) 529-3320 (24/7, 3775 Ridge Rd, Cleveland, OH 44144); customers call and pay Kufner directly or coordinate delivery with our shop (PCS Automotive does not provide company-operated or complimentary towing).',
    },
    {
      question: 'How does PCS Auto Body handle transparent billing and Ohio SB 306 compliance?',
      answer:
        'PCS Auto Body follows ORC § 2913.47 and Ohio SB 306 (R.C. 1345.82) strictly: we bill standard transparent shop rates, do not require Assignments of Benefits or Powers of Attorney, grant prompt insurer inspection access during business hours, and cease storage fees upon official total-loss notification.',
    },
  ],
  schemaService: {
    name: 'Collision Repair, Structural Frame Shop & Auto Body Paint',
    serviceType: 'Collision Repair',
    description:
      'Complete collision repair, in-house structural frame straightening, color-matched auto body paint, free insurance-independent estimates, and free loaner vehicles* at PCS Auto Body Shop, 13801 Triskett Rd, Cleveland, OH 44111.',
    shop: 'autoBody',
    offers: [
      {
        '@type': 'Offer',
        name: 'Free Collision Estimates & Inspections',
        price: '0.00',
        priceCurrency: 'USD',
        description: 'No-obligation visual collision damage estimates Mon–Fri 7:30 AM – 5:00 PM.',
      },
      {
        '@type': 'Offer',
        name: 'Complete Collision Repair, Frame Straightening & Paint',
        description:
          'All major insurance carriers welcome under Ohio Right to Choose (OAC 3901-1-54) with transparent Ohio SB 306 compliance.',
      },
    ],
  },
};

export const undercoatingPage: ServiceLandingData = {
  slug: 'undercoating',
  route: '/auto-body/undercoating/',
  shop: 'autoBody',
  title: 'Undercoating Cleveland OH | Rust Protection ($800+) | PCS',
  description:
    'Protect your frame & rockers from Northeast Ohio road salt at 13801 Triskett Rd, Cleveland 44111. Undercoating for cars from $800+; trucks quoted upfront.',
  breadcrumbName: 'Undercoating',
  eyebrow: 'PCS Auto Body • 13801 Triskett Rd',
  dropOffBadge: 'Walk-ins limited — call to schedule drop-off',
  h1Prefix: 'Ohio Road-Salt ',
  h1Accent: 'Undercoating & Rust Protection',
  h1Suffix: ' in Cleveland',
  heroLead:
    'Northeast Ohio rock salt and liquid brine attack vehicle frames, rocker panels, floor pans, and brake lines every winter — and drive-through car washes miss what sits underneath. Protect your vehicle at 13801 Triskett Rd.',
  priceCards: [
    {
      label: 'Passenger Cars Undercoating',
      price: 'From $800+',
      sublabel: 'Starting price for cars • Confirmed upon lift inspection',
      featured: true,
    },
    {
      label: 'Trucks & SUVs Undercoating',
      price: 'Quoted on Inspection',
      sublabel: 'Upfront written quote based on frame size & condition',
      featured: true,
    },
  ],
  priceFootnote:
    'Cars starting at $800+; trucks & SUVs quoted on inspection prior to work. Excludes applicable Ohio sales tax and 3% credit card surcharge (0% debit, prepaid, or cash). Call (216) 251-4242 to schedule drop-off.',
  trustPills: [
    'Family-Owned Since 1990',
    'Northeast Ohio Salt Defense',
    '4.8★ (160+ Google Reviews)',
  ],
  directAnswerHeading: 'How Much Does Vehicle Undercoating Cost in Cleveland at PCS Auto Body?',
  directAnswerBody:
    'At PCS Auto Body Shop (13801 Triskett Rd, Cleveland, OH 44111), undercarriage rust-protection undercoating for passenger cars starts at $800+, while trucks and SUVs are quoted upfront upon inspection based on vehicle size and undercarriage condition. Every vehicle is inspected before coating so you know the exact cost before work begins. Call (216) 251-4242 Mon–Fri 7:30 AM – 5:00 PM to schedule drop-off.',
  summaryRows: [
    { label: 'Passenger Cars', value: 'Starting at $800+ (confirmed on inspection)' },
    { label: 'Trucks & SUVs', value: 'Quoted upfront on inspection (by size & condition)' },
    { label: 'Protected Areas', value: 'Frame rails, rocker panels, subframes, floor pans & wheel wells' },
    { label: 'Location & Direct Phone', value: '13801 Triskett Rd, Cleveland 44111 • (216) 251-4242' },
    { label: 'Scheduling', value: 'Mon–Fri 7:30 AM – 5:00 PM • Drop-off required' },
    { label: 'Payment Terms', value: '0% fee on debit, prepaid & cash • 3% CC surcharge' },
  ],
  featuresEyebrow: 'Built for Cleveland Winters & Lake-Effect Salt',
  featuresHeading: 'Why Undercarriage Rust Protection Pays Off in Northeast Ohio',
  featuresIntro:
    'In Greater Cleveland, rust often ends a dependable car or pickup truck’s life long before the engine wears out. Dedicated undercoating creates a barrier between road brine and bare steel.',
  features: [
    {
      title: 'Frame Rails, Subframes & Floor Pan Shielding',
      description:
        'Targets the exact structural zones where Cuyahoga County salt spray settles and eats through factory coatings — preserving structural strength and resale value.',
      badge: 'Cars From $800+',
    },
    {
      title: 'Rocker Panels, Seams & Wheel-Well Protection',
      description:
        'Protects rust-prone rocker seams and wheel-arch cavities where packed slush traps moisture all winter long.',
    },
    {
      title: 'Thorough Pre-Coating Lift Inspection',
      description:
        'We put your car, SUV, or truck on the lift first, check undercarriage condition, and confirm your upfront written quote before starting — no surprise add-ons.',
      badge: 'Upfront Quote',
    },
    {
      title: 'Why Tunnel Car Washes Are Not Enough',
      description:
        'Quick undercarriage spray bars cannot flush salt packed inside frame channels or shield bare welds from the very next salted highway commute on I-90 or I-71.',
    },
    {
      title: 'Cars, Pickup Trucks, SUVs & Work Vehicles',
      description:
        'Whether you just bought a brand-new vehicle or want to extend the life of a paid-off daily driver or pickup truck, our 13801 Triskett Rd bays handle thorough prep and application.',
    },
    {
      title: 'Pair With Post-Winter Inside & Outside Detailing',
      description:
        'Coming out of winter? Pair undercarriage protection with inside & outside detailing (cars from $250, trucks/SUVs $350–$500) right in the same 13801 Triskett Rd facility.',
    },
  ],
  termsHeading: 'Undercoating Inspection, Pricing & Payment Policy',
  termsParagraphs: [
    'Undercoating for passenger cars starts at $800+; trucks and SUVs are quoted on inspection prior to service based on vehicle size, prep requirements, and undercarriage condition. Consistent with Ohio consumer repair standards (OAC 109:4-3-13), final pricing is confirmed with you before work begins.',
    'Because proper undercarriage prep, coating, and curing require dedicated bay time, walk-ins are limited and drop-off scheduling is required at 13801 Triskett Rd. Posted starting prices exclude applicable Ohio sales tax and the 3% credit card surcharge (0% surcharge on debit cards, prepaid cards, or cash).',
  ],
  relatedHeading: 'Other Services at PCS Auto Body (13801 Triskett Rd)',
  relatedLinks: [
    {
      title: 'Inside & Outside Detailing (From $250)',
      subtitle: 'Remove winter salt stains & grime — Cars $250+, Trucks & SUVs $350–$500.',
      href: '/auto-body/detailing/',
    },
    {
      title: 'Collision Repair & Frame Shop',
      subtitle: '4.8★ collision center, structural frame shop, paint & free estimates.',
      href: '/auto-body/collision-repair/',
    },
    {
      title: 'PCS Auto Body Shop Overview',
      subtitle: 'View all 13801 Triskett Rd capabilities, shop photos & FAQs.',
      href: '/auto-body/',
    },
  ],
  faqHeading: 'Undercoating & Rust Protection FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'How much does undercoating cost for cars, trucks, and SUVs in Cleveland?',
      answer:
        'At PCS Auto Body (13801 Triskett Rd), undercoating for passenger cars starts at $800+, and trucks and SUVs are quoted upfront upon inspection based on vehicle size and undercarriage condition. Ohio sales tax and a 3% credit card surcharge (0% on debit, prepaid, or cash) are extra where applicable.',
    },
    {
      question: 'When is the best time of year to undercoat my vehicle in Northeast Ohio?',
      answer:
        'Late summer and fall (before the first winter road-salt treatment) are ideal for locking out winter brine, while spring is a great window after salt season once the undercarriage is dry and cleaned. We schedule undercoating drop-offs year-round Monday through Friday.',
    },
    {
      question: 'Why aren’t tunnel car washes enough to stop Cleveland road-salt rust?',
      answer:
        'Drive-through car wash sprayers only rinse exposed flat surfaces briefly — they leave liquid brine inside frame rails, rocker cavities, and seams, and provide zero lasting barrier on your very next drive on salted roads.',
    },
    {
      question: 'Can both newer and older vehicles be undercoated at 13801 Triskett Rd?',
      answer:
        'Yes. Brand-new vehicles benefit from sealing factory-clean metal before salt exposure, and older vehicles benefit from slowing down spreading surface rust. We inspect every vehicle on the lift first and confirm your quote upfront.',
    },
    {
      question: 'How do I schedule undercoating drop-off and what payment methods are accepted?',
      answer:
        'Call PCS Auto Body at (216) 251-4242 Monday through Friday, 7:30 AM – 5:00 PM to arrange a quick inspection and drop-off at 13801 Triskett Rd. We accept cash, debit cards, prepaid cards (0% surcharge), and major credit cards (3% credit card surcharge).',
    },
  ],
  schemaService: {
    name: 'Vehicle Undercoating & Ohio Road-Salt Rust Protection',
    serviceType: 'Vehicle Undercoating',
    description:
      'Undercarriage rust protection and road-salt undercoating at PCS Auto Body Shop, 13801 Triskett Rd, Cleveland, OH 44111. Cars starting at $800+; trucks and SUVs quoted upfront on inspection.',
    shop: 'autoBody',
    offers: [
      {
        '@type': 'Offer',
        name: 'Car Undercoating (Ohio Road-Salt Protection)',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '800.00',
          priceCurrency: 'USD',
        },
        description:
          'Undercarriage rust protection for passenger cars starting at $800+ (trucks & SUVs quoted on inspection; tax & 3% CC fee extra).',
      },
    ],
  },
};

export const detailingPage: ServiceLandingData = {
  slug: 'detailing',
  route: '/auto-body/detailing/',
  shop: 'autoBody',
  title: 'Car & Truck Detailing Cleveland OH | From $250 | PCS Auto Body',
  description:
    'Full inside & outside detailing at 13801 Triskett Rd, Cleveland 44111. Cars starting at $250, Trucks & SUVs $350–$500. Post-winter salt & grime cleanup.',
  breadcrumbName: 'Auto Detailing',
  eyebrow: 'PCS Auto Body • 13801 Triskett Rd',
  dropOffBadge: 'Walk-ins limited — drop-off recommended',
  h1Prefix: 'Inside & Outside Auto Detailing in Cleveland — ',
  h1Accent: 'Cars From $250',
  heroLead:
    'Restore a clean, fresh interior and glossy exterior finish at 13801 Triskett Rd. Ideal for Cleveland post-winter salt stains, family SUVs, daily commuters, trade-in prep, and work trucks.',
  priceCards: [
    {
      label: 'Passenger Cars (Inside & Outside)',
      price: 'From $250',
      sublabel: 'Most cars $250 • Major cleanup quoted prior to service',
      featured: true,
    },
    {
      label: 'Trucks & SUVs (Inside & Outside)',
      price: '$350 – $500',
      sublabel: 'Based on vehicle size & condition • Confirmed upfront',
      featured: true,
    },
  ],
  priceFootnote:
    'Most cars $250 (heavy pet hair, excessive soil, or major cleanup quoted before service). Trucks & SUVs $350–$500 by size & condition. Excludes OH tax & 3% CC fee (0% debit, prepaid, or cash). Drop-off recommended.',
  trustPills: [
    'Family-Owned Since 1990',
    'Complete Inside & Outside Clean',
    '4.8★ (160+ Google Reviews)',
  ],
  directAnswerHeading: 'How Much Does Full Inside and Outside Auto Detailing Cost in Cleveland?',
  directAnswerBody:
    'At PCS Auto Body Shop (13801 Triskett Rd, Cleveland, OH 44111), complete Inside & Outside Detailing starts at $250 for passenger cars (most cars are $250; heavy pet hair, excessive soil, or major cleanup is quoted before service) and ranges from $350 to $500 for trucks and SUVs depending on size and condition. Ohio sales tax and a 3% credit card surcharge (0% on debit, prepaid, or cash) apply where applicable. Call (216) 251-4242 to schedule drop-off.',
  summaryRows: [
    { label: 'Passenger Cars', value: 'Starting at $250 (most cars $250; major cleanup quoted upfront)' },
    { label: 'Trucks & SUVs', value: '$350–$500 based on size & condition' },
    { label: 'Scope of Service', value: 'Complete interior deep clean + exterior wash & finish' },
    { label: 'Location & Direct Phone', value: '13801 Triskett Rd, Cleveland 44111 • (216) 251-4242' },
    { label: 'Hours & Scheduling', value: 'Mon–Fri 7:30 AM – 5:00 PM • Drop-off recommended' },
    { label: 'Payment Terms', value: '0% fee on debit, prepaid & cash • 3% CC surcharge' },
  ],
  featuresEyebrow: 'Inside & Outside Detailing Bay — 13801 Triskett Rd',
  featuresHeading: 'Deep Interior Revival & Exterior Shine Without Shortcuts',
  featuresIntro:
    'We detail vehicles inside our dedicated body and finishing bay at 13801 Triskett Rd — giving your interior carpets, seats, trim, and paint the care an express wash never touches.',
  features: [
    {
      title: 'Deep Interior Cabin Cleaning',
      description:
        'Thorough vacuuming, floor-mat and carpet salt-stain cleanup, seat care, dashboard, console, vents, door panels, and streak-free interior glass.',
      badge: 'Inside Clean',
    },
    {
      title: 'Exterior Wash, Finish & Wheel Care',
      description:
        'Careful exterior hand cleanup, road-film and winter grime removal, wheel and tire dressing, door jambs, and glossy exterior polish.',
      badge: 'Outside Polish',
    },
    {
      title: 'Cleveland Post-Winter Salt & Grime Removal',
      description:
        'White salt crust on carpets and dull winter haze on clear coat damage interiors and paint if left through spring. Our full detail clears winter buildup inside and out.',
      badge: 'Salt Cleanup',
    },
    {
      title: 'Transparent Pricing Before We Start',
      description:
        'Most cars are $250 and trucks/SUVs are $350–$500. If heavy pet hair, mud, or major stains require extra time, we confirm the exact quote with you before starting.',
      badge: 'Upfront Quote',
    },
    {
      title: 'Family SUVs, Pickup Trucks & Lease Returns',
      description:
        'Refresh your daily driver, clean up a hard-working pickup cab, or get your vehicle looking sharp before selling or returning a lease.',
    },
    {
      title: 'Pair With Paint Touch-Ups or Undercoating',
      description:
        'Because our detailing bay is inside PCS Auto Body Shop at 13801 Triskett Rd, you can ask about minor body/paint repairs or rust-protection undercoating during the same visit.',
    },
  ],
  termsHeading: 'Detailing Pricing, Drop-Off & Payment Policy',
  termsParagraphs: [
    'Inside & Outside Detailing starts at $250 for passenger cars (most cars are $250; heavily soiled vehicles, heavy pet hair, or major cleanup jobs are quoted in advance before work begins) and $350–$500 for trucks and SUVs based on vehicle size and condition.',
    'Because full inside and outside detailing takes dedicated bay and drying time, walk-ins are limited and drop-off is recommended Monday through Friday, 7:30 AM – 5:00 PM at 13801 Triskett Rd. Prices exclude applicable Ohio sales tax and a 3% credit card surcharge (0% surcharge on debit cards, prepaid cards, or cash).',
  ],
  relatedHeading: 'Other Services at PCS Auto Body (13801 Triskett Rd)',
  relatedLinks: [
    {
      title: 'Ohio Road-Salt Undercoating ($800+ Cars)',
      subtitle: 'Protect your frame and rockers from Cleveland winter brine and salt.',
      href: '/auto-body/undercoating/',
    },
    {
      title: 'Collision Repair & Frame Shop',
      subtitle: '4.8★ collision center, structural frame shop, paint & free estimates.',
      href: '/auto-body/collision-repair/',
    },
    {
      title: 'PCS Auto Body Shop Overview',
      subtitle: 'Explore all 13801 Triskett Rd body, frame, and finishing services.',
      href: '/auto-body/',
    },
  ],
  faqHeading: 'Auto Detailing FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'How much does inside and outside detailing cost at PCS Auto Body?',
      answer:
        'Full Inside & Outside Detailing starts at $250 for cars (most cars are $250) and is $350–$500 for trucks and SUVs depending on size and condition. Ohio sales tax and a 3% credit card surcharge (0% on debit, prepaid, or cash) apply where applicable.',
    },
    {
      question: 'What is included in your full inside and outside detailing service?',
      answer:
        'Our detailing package covers both the interior and exterior — including thorough vacuuming, salt and grime cleanup, surfaces, trim, and glass inside, plus exterior wash, finishing polish, door jambs, and wheel cleanup outside.',
    },
    {
      question: 'When would a vehicle cost more than the $250 starting price for cars?',
      answer:
        'Most passenger cars are $250. Vehicles with heavy pet hair, excessive mud or soil, spills, or major cleanup needs require additional labor — we always inspect your vehicle and confirm any adjusted quote upfront before beginning work.',
    },
    {
      question: 'How long does detailing take and do I need to drop off my vehicle?',
      answer:
        'A thorough inside and outside detail requires dedicated bay and interior drying time, so walk-ins are limited and weekday drop-off is recommended. Call (216) 251-4242 Mon–Fri 7:30 AM – 5:00 PM to schedule your drop-off at 13801 Triskett Rd.',
    },
    {
      question: 'Does detailing help remove Cleveland winter salt stains and grime?',
      answer:
        'Yes. Post-winter detailing is one of our most popular services in West Park, Lakewood, and Rocky River — lifting road-salt residue out of carpets and mats and clearing dull winter film off exterior paint and trim.',
    },
  ],
  schemaService: {
    name: 'Inside & Outside Auto Detailing (Cars, Trucks & SUVs)',
    serviceType: 'Auto Detailing',
    description:
      'Complete inside and outside auto detailing at PCS Auto Body Shop, 13801 Triskett Rd, Cleveland, OH 44111. Cars starting at $250; Trucks & SUVs $350–$500 based on size and condition.',
    shop: 'autoBody',
    offers: [
      {
        '@type': 'Offer',
        name: 'Inside & Outside Car Detailing',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '250.00',
          priceCurrency: 'USD',
        },
        description:
          'Starting at $250 for most cars; heavy soil or major cleanup quoted before service (OH tax & 3% CC fee extra).',
      },
      {
        '@type': 'Offer',
        name: 'Inside & Outside Truck & SUV Detailing',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '350.00',
          maxPrice: '500.00',
          priceCurrency: 'USD',
        },
        description:
          '$350–$500 based on size and condition (OH tax & 3% CC fee extra).',
      },
    ],
  },
};

export const checkEngineDiagnosticsPage: ServiceLandingData = {
  slug: 'check-engine-diagnostics',
  route: '/services/check-engine-diagnostics/',
  shop: 'autoRepair',
  title: 'Free Check-Engine Diagnostics Cleveland OH | PCS Automotive',
  description:
    'Free check-engine code scanning & initial diagnostics at 13920 Triskett Rd, Cleveland 44111. Upfront quotes on extended testing, 12-mo/12k-mi warranty.',
  breadcrumbName: 'Check-Engine Diagnostics',
  eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
  dropOffBadge: 'Walk-ins limited — drop-off recommended',
  h1Prefix: 'Free Check-Engine Diagnostics in ',
  h1Accent: 'Cleveland, OH (West Park 44111)',
  heroLead:
    'Warning light on your dash? Get free check-engine code scanning and an honest initial inspection from seasoned mechanics at 13920 Triskett Rd — not a parts-store printout that leaves you guessing which part to replace.',
  priceCards: [
    {
      label: 'Check-Engine Scan & Initial Inspection',
      price: 'FREE',
      sublabel: 'Initial OBD-II fault scan & inspection • No obligation',
      featured: true,
    },
    {
      label: 'Extended Electrical or Teardown Testing',
      price: 'Quoted Upfront',
      sublabel: 'Only if deeper circuit/teardown testing is needed (OAC 109:4-3-13)',
      featured: true,
    },
  ],
  priceFootnote:
    'Initial check-engine code scanning and inspections are free at 13920 Triskett Rd. Extended electrical or teardown diagnostics, if needed, are quoted in advance before work begins. Qualifying repairs carry our 12-month / 12,000-mile warranty.',
  trustPills: [
    'Family-Owned Since 1990',
    '12-Mo / 12k-Mi Warranty',
    '4.5★ (289 Google Reviews)',
  ],
  directAnswerHeading: 'Where Can I Get Free Check-Engine Light Diagnostics in Cleveland?',
  directAnswerBody:
    'At PCS Automotive (13920 Triskett Rd, Cleveland, OH 44111), initial check-engine code scanning and visual inspections are free Monday through Friday, 7:30 AM – 5:00 PM — and we also offer a Free Pre-Purchase Used-Car Inspection covering both shops (a mechanical lift underside check at 13920 Triskett Rd plus a body, frame, and rust check at 13801 Triskett Rd; call ahead / appointment required). Our experienced technicians read fault codes, inspect mechanical or vacuum issues, and give you a clear repair plan — and if extended electrical troubleshooting or component teardown is required, we quote that upfront before doing any billable work. Call (216) 251-3130.',
  summaryRows: [
    { label: 'Initial Code Scan', value: 'FREE check-engine code scan & initial visual inspection' },
    { label: 'Pre-Purchase Inspection', value: 'FREE 2-shop used-car inspection (13920 lift + 13801 body/rust; appt. req.)' },
    { label: 'Extended Diagnostics', value: 'Electrical or teardown testing quoted upfront in advance' },
    { label: 'Common Fault Codes', value: 'Misfires, O2 sensors, P0420 catalytic, EVAP, battery & ABS' },
    { label: 'Location & Direct Phone', value: '13920 Triskett Rd, Cleveland 44111 • (216) 251-3130' },
    { label: 'Loaners & Financing', value: 'Free loaner cars* & 13920 Snap Loan financing (0% CC fee)' },
  ],
  featuresEyebrow: 'Root-Cause Troubleshooting — Not Parts Guessing',
  featuresHeading: 'What We Diagnose Behind Your Check-Engine & Warning Lights',
  featuresIntro:
    'A trouble code points to a circuit or system — not always a single bad sensor. Pinpointing the real root cause first saves you from paying twice for parts you never needed.',
  features: [
    {
      title: 'Free OBD-II Check-Engine Code Scan',
      description:
        'We pull active and pending trouble codes on domestic and import vehicles and walk you through what the code means in plain English before any paid work begins.',
      badge: 'Free Scan',
    },
    {
      title: 'Engine Misfire, Coil & Spark Plug Faults',
      description:
        'Rough idle, hesitation, or flashing check-engine light (P0300–P0308)? We trace ignition coils, spark plugs, fuel injectors, and vacuum leaks accurately so you do not damage your catalytic converter.',
    },
    {
      title: 'O2 Sensor, P0420 & Emissions Troubleshooting',
      description:
        'Before spending money on a new converter, we check for Cleveland road-salt exhaust leaks, faulty oxygen sensors, and exhaust efficiency faults so you fix the real problem.',
      badge: 'Emissions Ready',
    },
    {
      title: 'EVAP, Cooling, Battery & Charging Diagnostics',
      description:
        'Gas-cap EVAP leaks, purge valves, thermostat codes, airflow sensors, and slow winter cranking — we load-test batteries, starters, and alternators to restore reliability and Ohio E-Check readiness.',
    },
    {
      title: 'Free Pre-Purchase Used-Car Inspection (2 Shops)',
      description:
        'Evaluating a used car before buying? Schedule our Free Pre-Purchase Used-Car Inspection: a mechanical lift underside inspection at 13920 Triskett Rd paired with a body, frame, and rust check at 13801 Triskett Rd. Call (216) 251-3130 ahead — appointment required Mon–Fri 7:30 AM – 5:00 PM.',
      badge: 'FREE • Appt Req.',
    },
    {
      title: 'Upfront Quotes & Free Loaner Vehicles*',
      description:
        'Extended electrical or teardown diagnostics and all repair work are quoted upfront under Ohio OAC 109:4-3-13, with first-come, first-served free loaner cars* available while repairs are completed.',
      badge: 'Free Loaners*',
    },
  ],
  termsHeading: 'Free Scan Scope, Extended Diagnostics & Ohio Repair Rights',
  termsParagraphs: [
    'At 13920 Triskett Rd, initial check-engine code scanning and visual inspections are free with no obligation. When a complex intermittent fault, wiring-harness short, or internal engine issue requires extended electrical troubleshooting or component teardown, our team provides an upfront estimate and gets your approval first under Ohio Motor Vehicle Repairs Rule OAC 109:4-3-13.',
    'Qualifying mechanical repairs using PCS-supplied parts are backed by our 12-month / 12,000-mile parts and labor warranty. All repair totals exclude applicable Ohio sales tax and a 3% credit card surcharge (0% surcharge on debit cards, prepaid cards, cash, or Snap Loan financing invoices for qualifying $300+ repairs). Walk-ins are limited — drop-off is recommended.',
  ],
  relatedHeading: 'Other Mechanic Services at 13920 Triskett Rd',
  relatedLinks: [
    {
      title: 'Muffler & Exhaust Repair',
      subtitle: 'Fix exhaust leaks, rusted pipes, flex pipes & catalytic converter faults.',
      href: '/services/muffler-exhaust/',
    },
    {
      title: 'Steering & Suspension Repair',
      subtitle: 'Shocks, struts, tie rods, ball joints, control arms & CV axles.',
      href: '/services/steering-suspension/',
    },
    {
      title: 'Brake Pads & Rotors ($375 / $475)',
      subtitle: 'Front or rear disc brake replacement with 12-mo/12k-mi warranty.',
      href: '/services/brake-repair/',
    },
    {
      title: 'Oil Changes ($50 / $75)',
      subtitle: 'Standard $50 and Full Synthetic $75 up to 5 quarts (+$10/qt over 5).',
      href: '/services/oil-change/',
    },
  ],
  faqHeading: 'Check-Engine Diagnostics FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'Is check-engine light scanning really free at PCS Automotive?',
      answer:
        'Yes. Initial check-engine code scanning and basic visual inspections are free at our 13920 Triskett Rd Mechanic Shop. If a difficult electrical, wiring, or internal issue requires extended teardown or circuit testing, we always quote that clearly in advance before doing any billable work.',
    },
    {
      question: 'Why bring my check-engine light to a mechanic instead of an auto parts store?',
      answer:
        'Parts stores hand you a generic code number aimed at selling parts over the counter, which often leads to replacing a good sensor while the real fault (like a vacuum or exhaust leak) stays broken. Our Cleveland mechanics interpret codes in context and inspect the vehicle properly so you only pay for the right repair.',
    },
    {
      question: 'Is it safe to drive with a steady vs. flashing check-engine light?',
      answer:
        'A steady check-engine light should be scanned promptly before fuel economy drops or secondary wear builds up. A flashing check-engine light usually signals an active engine misfire that can quickly overheat and damage your catalytic converter — avoid heavy driving and call (216) 251-3130 right away.',
    },
    {
      question: 'Do I need to drop off my car for diagnostics and repairs?',
      answer:
        'Because our bays stay busy with full mechanical work, walk-ins are limited and weekday drop-off is recommended. Call (216) 251-3130 Monday through Friday, 7:30 AM – 5:00 PM so we can coordinate a quick scan or drop-off time.',
    },
    {
      question: 'Do you offer a Free Pre-Purchase Used-Car Inspection before I buy a used vehicle?',
      answer:
        'Yes. PCS Automotive provides a Free Pre-Purchase Used-Car Inspection combining a mechanical lift underside check at 13920 Triskett Rd with a body, frame, and rust inspection at 13801 Triskett Rd. Please call (216) 251-3130 ahead — an appointment is required Monday through Friday, 7:30 AM – 5:00 PM.',
    },
    {
      question: 'Are diagnostic repairs covered by your warranty and eligible for loaners or financing?',
      answer:
        'Yes. Qualifying repairs carry our 12-month / 12,000-mile parts and labor warranty, free loaner vehicles* are available first-come, first-served while your vehicle is in our shop (full-coverage insurance covering loaner use required; no smoking/vaping; prompt return), and qualifying $300+ invoices at 13920 Triskett Rd are eligible for Snap Loan financing with 0% credit card surcharge.',
    },
  ],
  schemaService: {
    name: 'Free Check-Engine Diagnostics & Warning Light Inspection',
    serviceType: 'Automotive Diagnostics',
    description:
      'Free check-engine code scanning and initial inspections at 13920 Triskett Rd, Cleveland, OH 44111; extended electrical or teardown diagnostics quoted upfront before work begins.',
    shop: 'autoRepair',
    offers: [
      {
        '@type': 'Offer',
        name: 'Free Check-Engine Code Scan & Initial Inspection',
        price: '0.00',
        priceCurrency: 'USD',
        description:
          'Free initial OBD-II check-engine code scanning and visual inspection; extended electrical or teardown diagnostics quoted upfront.',
      },
    ],
  },
};

export const steeringSuspensionPage: ServiceLandingData = {
  slug: 'steering-suspension',
  route: '/services/steering-suspension/',
  shop: 'autoRepair',
  title: 'Steering & Suspension Repair Cleveland OH | PCS Automotive',
  description:
    'Shocks, struts, tie rods, ball joints, control arms, CV axles & wheel bearings at 13920 Triskett Rd, Cleveland 44111. Pair with a $150 wheel alignment.',
  breadcrumbName: 'Steering & Suspension',
  eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
  dropOffBadge: 'Walk-ins limited — drop-off recommended',
  h1Prefix: 'Steering & Suspension Repair in ',
  h1Accent: 'Cleveland, OH (West Park 44111)',
  heroLead:
    'Clunking over West Side potholes, wandering steering, humming wheel bearings, or bouncing struts? Our 13920 Triskett Rd mechanics inspect and repair shocks, struts, tie rods, ball joints, control arms, CV axles, and hub bearings — and handle your $150 wheel alignment under the same roof.',
  priceCards: [
    {
      label: 'Front-End & Suspension Inspection',
      price: 'Upfront Quote',
      sublabel: 'Honest lift check of worn joints, bushings, struts & bearings',
      featured: true,
    },
    {
      label: 'Pair With Wheel Alignment',
      price: '$150 Alignment',
      sublabel: 'Most cars, SUVs & light trucks • Drop-off required Mon–Fri',
      featured: true,
    },
  ],
  priceFootnote:
    'Steering & suspension repairs quoted upfront after lift inspection (Ohio OAC 109:4-3-13). $150 wheel alignment applies to most cars, SUVs & light trucks (drop-off required; excludes HD/lifted vehicles & ADAS calibration). Tax & 3% CC fee extra (0% debit/cash/Snap Loan).',
  trustPills: [
    'Family-Owned Since 1990',
    '12-Mo / 12k-Mi Warranty',
    '4.5★ (289 Google Reviews)',
  ],
  directAnswerHeading: 'What Causes Clunking, Vibrations, or Loose Steering on Cleveland Roads?',
  directAnswerBody:
    'Deep Northeast Ohio potholes and winter road salt wear out struts, shock absorbers, sway-bar links, ball joints, control arm bushings, tie rod ends, CV axles, and wheel hub bearings fast. At PCS Automotive (13920 Triskett Rd, Cleveland, OH 44111), we inspect your front and rear suspension on the lift, show you exactly what is loose or unsafe, quote repairs upfront under Ohio OAC 109:4-3-13, and back qualifying work with a 12-month / 12,000-mile warranty. Call (216) 251-3130.',
  summaryRows: [
    { label: 'Core Suspension Work', value: 'Shocks, struts, coil springs, sway-bar links & control arms' },
    { label: 'Steering & Drivetrain', value: 'Tie rod ends, ball joints, rack & pinion, CV axles & hub bearings' },
    { label: 'Post-Repair Alignment', value: '$150 wheel alignment (most cars/SUVs/light trucks; drop-off req.)' },
    { label: 'Location & Direct Phone', value: '13920 Triskett Rd, Cleveland 44111 • (216) 251-3130' },
    { label: 'Warranty Coverage', value: '12-Month / 12,000-Mile parts & labor (PCS-supplied parts)' },
    { label: 'Loaners & Financing', value: 'Free loaner cars* & 13920 Snap Loan financing (0% CC fee)' },
  ],
  featuresEyebrow: 'Built for Cleveland Potholes & Winter Salt',
  featuresHeading: 'Complete Front-End, Ride-Control & Drivetrain Wear Repair',
  featuresIntro:
    'Worn steering and suspension parts ruin brand-new tires, lengthen stopping distances, and turn highway lane changes unpredictable. We restore tight, predictable handling cleanly.',
  features: [
    {
      title: 'Shocks, Struts & Coil Springs',
      description:
        'Stop excessive bouncing, nose-diving under braking, leaking strut oil, and snapped salt-rusted coil springs with properly matched ride-control assemblies.',
      badge: 'Ride Control',
    },
    {
      title: 'Tie Rods, Ball Joints & Control Arms',
      description:
        'Eliminate steering play, front-end clunks over bumps, and premature inside tire wear by replacing loose ball joints, inner/outer tie rod ends, and cracked control arm bushings.',
      badge: 'Safety Critical',
    },
    {
      title: 'Wheel Hub Bearings & CV Axles',
      description:
        'Roaring or humming that gets louder with speed often points to a failing hub bearing, while clicking on sharp turns points to a torn CV axle boot. We pinpoint the exact wheel and fix it right.',
      badge: 'Noise & Vibration',
    },
    {
      title: 'Sway Bar Links & Bushings',
      description:
        'Rattling over rough West Park and Lakewood side streets is frequently caused by broken sway-bar end links or worn bushings — inspected and repaired without unnecessary upsells.',
    },
    {
      title: 'In-House $150 Wheel Alignment',
      description:
        'After replacing tie rods, struts, or control arms, we complete your $150 wheel alignment (drop-off required; most cars, SUVs & light trucks) right in the same shop.',
      badge: '$150 Drop-Off',
    },
    {
      title: 'Free Loaners*, Warranty & 13920 Financing',
      description:
        'Qualifying suspension repairs carry our 12-month / 12,000-mile warranty, first-come, first-served free loaner vehicles*, and optional Snap Loan financing ($300+ invoices, 0% CC surcharge).',
      badge: '12-Mo / 12k-Mi',
    },
  ],
  termsHeading: 'Suspension Inspection, Estimates, Alignment & Payment Terms',
  termsParagraphs: [
    'Every steering and suspension job begins with a hands-on lift inspection and an upfront estimate under Ohio OAC 109:4-3-13 so you approve exact costs before work begins. Many steering and strut replacements require a follow-up wheel alignment so your tires wear evenly.',
    'Standard wheel alignments are $150 for most passenger cars, SUVs, and light-duty trucks (drop-off required; excludes 3/4-ton+/heavy-duty or lifted/modified suspensions, specialty shim kits, severely seized adjusters/camber bolts, and ADAS steering-angle recalibration, which are quoted separately). Qualifying repairs carry our 12-month / 12,000-mile warranty. Prices exclude Ohio sales tax and a 3% credit card surcharge (0% debit, prepaid, cash, or Snap Loan invoices).',
  ],
  relatedHeading: 'Related Mechanical Services at 13920 Triskett Rd',
  relatedLinks: [
    {
      title: 'Wheel Alignments ($150)',
      subtitle: 'Precision drop-off alignment after pothole hits or front-end repairs.',
      href: '/services/wheel-alignment/',
    },
    {
      title: 'Brake Pads & Rotors ($375 / $475)',
      subtitle: 'Front or rear disc brake replacement with 12-mo/12k-mi warranty.',
      href: '/services/brake-repair/',
    },
    {
      title: 'New Tires & Free Flat Repair',
      subtitle: 'All major new tire brands via distributors + free flat tire plugs.',
      href: '/services/tires/',
    },
    {
      title: 'Free Check-Engine Diagnostics',
      subtitle: 'Free initial check-engine code scan & honest root-cause inspection.',
      href: '/services/check-engine-diagnostics/',
    },
  ],
  faqHeading: 'Steering & Suspension FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'What are the most common signs my car needs steering or suspension repair?',
      answer:
        'Watch for clunking or rattling over bumps, a steering wheel that feels loose or pulls to one side, uneven or cupped tire tread wear, humming or roaring that grows louder at highway speed (wheel bearing), clicking on tight turns (CV axle), or excessive bouncing after hitting potholes.',
    },
    {
      question: 'Do I need a wheel alignment after replacing struts, tie rods, or control arms?',
      answer:
        'In most cases, yes. Replacing steering or suspension components changes wheel geometry, and driving without an alignment can scrub out good tires within a few thousand miles. We handle both the repair and your $150 drop-off wheel alignment (most cars, SUVs & light trucks) at 13920 Triskett Rd.',
    },
    {
      question: 'Can you inspect my front end after hitting a hard Cleveland pothole?',
      answer:
        'Yes. A hard pothole strike can bend a strut, crack a wheel bearing, damage a tie rod or ball joint, or knock alignment out of spec. Call (216) 251-3130 Mon–Fri 7:30 AM – 5:00 PM to arrange a drop-off inspection before the damage ruins your tires.',
    },
    {
      question: 'Are shocks, struts, and suspension repairs covered by your warranty?',
      answer:
        'Yes. Qualifying steering, suspension, CV axle, and hub bearing repairs using PCS-supplied parts are covered by our 12-month / 12,000-mile parts and labor warranty (whichever comes first).',
    },
    {
      question: 'Are free loaner cars or financing available for larger suspension jobs?',
      answer:
        'Yes. Free loaner vehicles are available first-come, first-served while your vehicle is in our bays (active full-coverage insurance covering loaner use required; no smoking/vaping; prompt return when ready), and qualifying $300+ mechanical invoices at 13920 Triskett Rd are eligible for Snap Loan financing with 0% credit card surcharge.',
    },
  ],
  schemaService: {
    name: 'Steering, Suspension, Shocks, Struts, CV Axles & Hub Bearings Repair',
    serviceType: 'Suspension and Steering Repair',
    description:
      'Complete steering and suspension repair at 13920 Triskett Rd, Cleveland, OH 44111: shocks, struts, tie rods, ball joints, control arms, CV axles, wheel hub bearings, and $150 drop-off wheel alignments.',
    shop: 'autoRepair',
    offers: [
      {
        '@type': 'Offer',
        name: 'Steering & Suspension Inspection and Repair',
        description:
          'Upfront written estimates under Ohio OAC 109:4-3-13 for shocks, struts, tie rods, ball joints, control arms, CV axles & wheel bearings with 12-month / 12,000-mile warranty.',
      },
    ],
  },
};

export const fleetCommercialPage: ServiceLandingData = {
  slug: 'fleet-commercial',
  route: '/services/fleet-commercial/',
  shop: 'autoRepair',
  title: 'Fleet, Box Truck & Mobility Van Repair Cleveland | PCS',
  description:
    'Commercial fleet, box truck, work van & wheelchair-lift vehicle repair at 13920 Triskett Rd, Cleveland 44111. Upfront estimates & weekday drop-off.',
  breadcrumbName: 'Commercial Fleets & Mobility Vans',
  eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
  dropOffBadge: 'Commercial Drop-Off • Mon–Fri 7:30 AM – 5:00 PM',
  h1Prefix: 'Commercial Fleet, ',
  h1Accent: 'Box Truck & Wheelchair-Lift Van Repair',
  h1Suffix: ' in Cleveland',
  heroLead:
    'Downtime costs your business money and disrupts essential passenger transport. Our staffed mechanical bays at 13920 Triskett Rd maintain local work vans, box trucks, business fleets, and wheelchair-lift mobility vehicles across Cleveland’s West Side.',
  priceCards: [
    {
      label: 'Commercial & Fleet Diagnostics',
      price: 'Upfront Quotes',
      sublabel: 'Clear written estimates before work begins (Ohio OAC 109:4-3-13)',
      featured: true,
    },
    {
      label: 'Commercial Scope at 13920 Triskett Rd',
      price: 'Vans & Box Trucks',
      sublabel: 'Work vans, box trucks & mobility vehicles (no heavy semis/motorhomes)',
      featured: true,
    },
  ],
  priceFootnote:
    'Commercial, 3/4-ton+, heavy-duty, box truck, and wheelchair-lift mechanical services are quoted upfront separately from standard passenger-car rates. We do not service heavy semi-trucks or motorhomes. Tax & 3% CC fee extra (0% debit/cash).',
  trustPills: [
    'Family-Owned Since 1990',
    '12-Mo / 12k-Mi Warranty',
    'West Park / I-90 & I-71 Access',
  ],
  directAnswerHeading: 'What Commercial Fleet and Mobility Vehicles Does PCS Automotive Service?',
  directAnswerBody:
    'At 13920 Triskett Rd in Cleveland, OH 44111 — right off I-90, I-71, and West 140th Street — PCS Automotive performs mechanical maintenance and repair for local business fleets, cargo and contractor work vans, box trucks, and wheelchair-lift / medical transport vehicles. We handle preventative maintenance, brakes, suspension, exhaust, tires, batteries, cooling, A/C, and diagnostics with clear upfront estimates. Note: we do not service heavy semi-trucks or motorhomes. Call (216) 251-3130.',
  summaryRows: [
    { label: 'Vehicles Serviced', value: 'Work vans, cargo vans, box trucks, fleet cars & mobility vans' },
    { label: 'Not Serviced', value: 'No heavy semi-trucks and no motorhomes' },
    { label: 'Core Fleet Services', value: 'Preventative oil/fluids, brakes, tires, suspension, exhaust & A/C' },
    { label: 'Location & Direct Phone', value: '13920 Triskett Rd, Cleveland 44111 • (216) 251-3130' },
    { label: 'Hours & Coordination', value: 'Mon–Fri 7:30 AM – 5:00 PM • Direct human counter (zero call centers)' },
    { label: 'Estimates & Payment', value: 'Upfront written quotes • 0% fee debit/cash • 3% CC surcharge' },
  ],
  featuresEyebrow: 'Built for Local Cleveland Trades & Transport Operators',
  featuresHeading: 'Reliable Mechanical Maintenance That Keeps Your Crew Moving',
  featuresIntro:
    'Many neighborhood shops turn away taller work vans, box trucks, and accessibility transport vehicles. Talk directly with our 13920 Triskett Rd counter for honest turnaround times and clear fleet paperwork.',
  features: [
    {
      title: 'Wheelchair-Lift & Mobility Transport Vehicles',
      description:
        'Experienced mechanical maintenance and repair for wheelchair-accessible vans and non-emergency transport vehicles that families and local providers rely on every weekday.',
      badge: 'Mobility Vans',
    },
    {
      title: 'Box Trucks & Local Delivery Vehicles',
      description:
        'Heavy-use brakes, exhaust, charging systems, cooling, tires, and suspension care built for stop-and-go Greater Cleveland delivery and contractor routes (excludes heavy semi-trucks).',
      badge: 'Box Trucks',
    },
    {
      title: 'Contractor, HVAC, Plumbing & Service Vans',
      description:
        'Keep Sprinter-size, Transit, Express, and Savana work vans dependable with scheduled fluid maintenance, heavy-duty brakes, tires, batteries, and fast fault diagnostics.',
      badge: 'Work Vans',
    },
    {
      title: 'New Commercial & Light-Truck Tire Orders',
      description:
        'New tires across all major brands ordered via wholesale distributors, plus mounting, balancing, rotations, free air checks, and free repairable tread-puncture flat repair (new tires only).',
    },
    {
      title: 'Brakes, Exhaust, Suspension & A/C Service',
      description:
        'One West Side shop for heavy-duty disc/drum brakes, salt-rusted mufflers and pipes, worn front-end joints, heating, and cab A/C — all quoted upfront before work starts.',
    },
    {
      title: 'Direct Local Counter & Upfront Paperwork',
      description:
        'No automated phone trees or corporate approval delays. Speak straight to our Triskett Road shop team Mon–Fri 7:30 AM – 5:00 PM for honest status updates and clear invoices.',
      badge: 'Direct Service',
    },
  ],
  termsHeading: 'Commercial Pricing Scope, Exclusions & Shop Policies',
  termsParagraphs: [
    'Commercial fleet vehicles, box trucks, 3/4-ton and 1-ton heavy-duty vans/trucks, and wheelchair-lift mobility vehicles require heavy-duty parts and lift time, so pricing is quoted upfront by inspection under Ohio OAC 109:4-3-13 rather than standard passenger-car rates (passenger $375/$475 brake rates and $150 alignment rates exclude 3/4-ton+/heavy-duty/commercial vehicles).',
    'PCS Automotive does not service heavy semi-trucks or motorhomes, and sells new tires only (no used tires, no mobile roadside tire service). Qualifying mechanical repairs using PCS-supplied parts carry our 12-month / 12,000-mile parts and labor warranty. Invoices exclude applicable Ohio sales tax and a 3% credit card surcharge (0% surcharge on debit cards, prepaid cards, cash, or Snap Loan financing invoices for qualifying personal/shop invoices at 13920 Triskett Rd).',
  ],
  relatedHeading: 'Other Mechanic Services at 13920 Triskett Rd',
  relatedLinks: [
    {
      title: 'Brake Repair & Heavy-Duty Inspections',
      subtitle: 'Passenger disc brakes ($375/$475) plus upfront heavy-duty quotes.',
      href: '/services/brake-repair/',
    },
    {
      title: 'New Tires & Free Flat Repair',
      subtitle: 'All major new tire brands via distributors + free flat tire plugs.',
      href: '/services/tires/',
    },
    {
      title: 'Muffler & Exhaust Repair',
      subtitle: 'Rusted pipes, mufflers, flex pipes & catalytic converter scans.',
      href: '/services/muffler-exhaust/',
    },
    {
      title: 'Free Check-Engine Diagnostics',
      subtitle: 'Free initial check-engine code scan & root-cause troubleshooting.',
      href: '/services/check-engine-diagnostics/',
    },
  ],
  faqHeading: 'Commercial Fleet & Mobility Van FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'What types of commercial and fleet vehicles do you service at 13920 Triskett Rd?',
      answer:
        'Our 13920 Triskett Rd Mechanic Shop services local business fleet cars, contractor and delivery cargo vans, box trucks, and wheelchair-lift / mobility transport vehicles. We do not service heavy semi-trucks or motorhomes.',
    },
    {
      question: 'Do you repair wheelchair-accessible vans and medical transport vehicles?',
      answer:
        'Yes. Our technicians have hands-on experience servicing the mechanical systems (brakes, tires, suspension, exhaust, heating/A/C, batteries, and preventative maintenance) of wheelchair-lift and accessibility transport vans.',
    },
    {
      question: 'Do standard passenger prices ($375/$475 brakes or $150 alignments) apply to box trucks or 3/4-ton+ vans?',
      answer:
        'No. Because 3/4-ton, 1-ton, dually, box truck, and commercial vehicles use heavier-duty components and extra service time, all commercial repairs and alignments are inspected and quoted upfront before work begins under Ohio OAC 109:4-3-13.',
    },
    {
      question: 'How do local businesses coordinate fleet drop-offs and turnaround times?',
      answer:
        'Call our 13920 Triskett Rd counter directly at (216) 251-3130 Monday through Friday, 7:30 AM – 5:00 PM. You speak straight with our local shop staff — never a call center — so we can schedule drop-offs cleanly and keep your vehicles earning.',
    },
    {
      question: 'What warranty and payment methods apply to fleet repairs?',
      answer:
        'Qualifying mechanical repairs using PCS-supplied parts carry our 12-month / 12,000-mile parts and labor warranty (whichever comes first; normal wear excluded). We accept debit cards, prepaid cards, and cash with 0% surcharge, and major credit cards with a 3% credit card surcharge.',
    },
  ],
  schemaService: {
    name: 'Commercial Fleet, Box Truck & Wheelchair-Lift Vehicle Repair',
    serviceType: 'Commercial Fleet Maintenance and Repair',
    description:
      'Mechanical repair and preventative maintenance for commercial fleets, work vans, box trucks, and wheelchair-lift mobility vehicles at 13920 Triskett Rd, Cleveland, OH 44111 (excludes heavy semi-trucks and motorhomes).',
    shop: 'autoRepair',
    offers: [
      {
        '@type': 'Offer',
        name: 'Commercial Fleet, Box Truck & Wheelchair-Lift Mechanical Service',
        description:
          'Upfront written estimates under Ohio OAC 109:4-3-13 for local business fleets, work vans, box trucks, and mobility transport vehicles at 13920 Triskett Rd.',
      },
    ],
  },
};

export const ohioRightToChoosePage: ServiceLandingData = {
  slug: 'ohio-right-to-choose-insurance',
  route: '/auto-body/ohio-right-to-choose-insurance/',
  shop: 'autoBody',
  title: 'Ohio Right to Choose Body Shop & Insurance Guide | PCS Auto Body',
  description:
    'Know your Ohio Right to Choose (OAC 3901-1-54) & SB 306 collision rights at PCS Auto Body, 13801 Triskett Rd, Cleveland 44111. Free estimates & loaners*.',
  breadcrumbName: 'Ohio Right to Choose & Insurance Guide',
  eyebrow: 'PCS Auto Body • 13801 Triskett Rd',
  dropOffBadge: 'All Major Insurance Welcome • Free Estimates',
  h1Prefix: 'Ohio Right to Choose Your ',
  h1Accent: 'Own Auto Body Shop',
  h1Suffix: ' — Cleveland Insurance Claim Guide',
  heroLead:
    'After an accident in Cleveland, your insurance adjuster may suggest a preferred direct-repair shop — but under Ohio law (OAC 3901-1-54), the choice of licensed collision shop is always yours. Bring your vehicle directly to PCS Auto Body Shop at 13801 Triskett Rd.',
  priceCards: [
    {
      label: 'Insurance-Independent Estimates',
      price: 'FREE',
      sublabel: 'Thorough written damage estimates • Zero obligation Mon–Fri',
      featured: true,
    },
    {
      label: 'Free Loaner Cars While in Shop',
      price: 'FREE Loaners*',
      sublabel: 'Even without rental coverage • Active full-coverage insurance req.',
      featured: true,
    },
  ],
  priceFootnote:
    'Free estimates Mon–Fri 7:30 AM – 5:00 PM at 13801 Triskett Rd. *Free loaners first-come, first-served with active full-coverage insurance covering loaner use (PCS Automotive is not responsible for insurance); no smoking/vaping; prompt return when ready.',
  trustPills: [
    'Ohio Right to Choose (OAC 3901-1-54)',
    'Ohio SB 306 (R.C. 1345.82) Compliant',
    '4.8★ (160+ Google Reviews)',
  ],
  directAnswerHeading: 'Can My Insurance Company Force Me to Use Their Preferred Body Shop in Ohio?',
  directAnswerBody:
    'No. Under Ohio Administrative Code 3901-1-54, no insurer can require you to repair your vehicle at a specific body shop or penalize you for choosing an independent licensed collision facility. PCS Auto Body Shop (13801 Triskett Rd, Cleveland, OH 44111) works directly with all major insurance carriers, writes thorough estimates focused on your vehicle’s safety and factory fit, follows Ohio SB 306 (R.C. 1345.82) and ORC § 2913.47 strictly, and provides free loaner cars*. Call (216) 251-4242.',
  summaryRows: [
    { label: 'Your Legal Choice', value: 'Ohio OAC 3901-1-54 — you choose any licensed body shop' },
    { label: 'Parts Disclosure Law', value: 'Ohio R.C. 1345.81 — written disclosure of non-OEM crash parts' },
    { label: 'Transparent Billing', value: 'Ohio SB 306 (R.C. 1345.82) & ORC § 2913.47 — standard shop rates' },
    { label: 'No AOB / POA Required', value: 'Zero Assignments of Benefits or Powers of Attorney required' },
    { label: 'Location & Direct Phone', value: '13801 Triskett Rd, Cleveland 44111 • (216) 251-4242' },
    { label: 'Loaner Vehicles*', value: 'Free loaner cars* (first-come, first-served; full coverage req.)' },
  ],
  featuresEyebrow: 'Plain-English Ohio Collision Claim Protection',
  featuresHeading: 'Four Ohio Driver Rights Every Cleveland Motorist Should Know',
  featuresIntro:
    'Insurance claims move faster and finish cleaner when you know how Ohio law protects your vehicle’s repair quality, parts choices, and billing transparency.',
  features: [
    {
      title: '1. Right to Choose Your Shop (OAC 3901-1-54)',
      description:
        'An insurer can give you a list of direct-repair shops, but Ohio law prohibits steering or requiring you to use them. Simply tell your adjuster you are taking your vehicle to PCS Auto Body at 13801 Triskett Rd.',
      badge: 'OAC 3901-1-54',
    },
    {
      title: '2. Written Parts Disclosure (Ohio R.C. 1345.81)',
      description:
        'Under Ohio law, any written collision estimate proposing non-OEM aftermarket crash parts must clearly identify them in writing so you understand exactly what goes onto your vehicle before repairs begin.',
      badge: 'R.C. 1345.81',
    },
    {
      title: '3. Transparent Claims & SB 306 Standards (R.C. 1345.82)',
      description:
        'PCS Auto Body follows Ohio SB 306 strictly: standard shop rates, zero Assignments of Benefits or Powers of Attorney required, prompt insurer inspection access during business hours, and halting storage fees upon official total-loss notice.',
      badge: 'Ohio SB 306',
    },
    {
      title: '4. Honest Claim Billing (ORC § 2913.47)',
      description:
        'We document damage accurately with photos and itemized supplements, coordinate directly with every major carrier, and maintain 100% honest, transparent billing compliant with Ohio law.',
      badge: 'ORC § 2913.47',
    },
    {
      title: '5. Direct Adjuster & Supplement Handling',
      description:
        'Hidden frame, bracket, or sensor damage often appears once damaged panels come off. We submit clear photographic supplements directly to your adjuster so nothing gets missed or rushed.',
    },
    {
      title: '6. Free Loaner Cars* Even Without Rental Coverage',
      description:
        'Do not have rental reimbursement on your policy? Our free loaner cars* at 13801 Triskett Rd keep you moving while your collision repair is underway (first-come, first-served; full-coverage insurance covering loaner use required).',
      badge: 'Free Loaners*',
    },
  ],
  termsHeading: 'What to Do Immediately After an Accident in Cleveland',
  termsParagraphs: [
    'Once everyone is safe and you have exchanged information or filed a police report, call PCS Auto Body Shop at (216) 251-4242 Monday through Friday, 7:30 AM – 5:00 PM. If your car is drivable, stop by 13801 Triskett Rd for a free written estimate, or use our after-hours night drop-box / key drop. If your vehicle is not drivable, we provide an independent third-party referral to Kufner Towing Inc. — (216) 529-3320 (24/7, 3775 Ridge Rd, Cleveland, OH 44144); customers call and pay Kufner Towing Inc. directly or coordinate delivery to 13801 Triskett Rd during business hours (PCS Automotive does not provide company-operated or complimentary towing).',
    'You only need one estimate to start your repair — even if an insurer asks you to visit a drive-in claims center first, you still retain the right under OAC 3901-1-54 to have repairs performed at PCS Auto Body Shop. Accepted payment methods include insurance claim checks, cash, debit cards, prepaid cards (0% surcharge), and major credit cards (3% credit card surcharge).',
  ],
  relatedHeading: 'Other Services at PCS Auto Body (13801 Triskett Rd)',
  relatedLinks: [
    {
      title: 'Collision Repair & Frame Shop',
      subtitle: 'In-house structural frame shop, factory-matched paint & free estimates.',
      href: '/auto-body/collision-repair/',
    },
    {
      title: 'Ohio Road-Salt Undercoating ($800+ Cars)',
      subtitle: 'Shield frames, rockers & brake lines from harsh Northeast Ohio salt.',
      href: '/auto-body/undercoating/',
    },
    {
      title: 'Inside & Outside Detailing (From $250)',
      subtitle: 'Full interior & exterior deep clean for cars ($250+) and trucks/SUVs ($350–$500).',
      href: '/auto-body/detailing/',
    },
    {
      title: 'PCS Auto Body Shop Overview',
      subtitle: 'Explore our 4-step collision process, shop photos & 13801 Triskett Rd details.',
      href: '/auto-body/',
    },
  ],
  faqHeading: 'Ohio Insurance & Collision Claim FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'Do I have to get three estimates before choosing PCS Auto Body in Ohio?',
      answer:
        'No. Ohio law does not require you to shop around for three estimates. Once you choose PCS Auto Body Shop at 13801 Triskett Rd, we prepare a thorough free written estimate and coordinate directly with your insurance company or the at-fault driver’s carrier.',
    },
    {
      question: 'What should I say if my insurer pushes a preferred or direct-repair shop?',
      answer:
        'Simply state: “Under Ohio law, I am choosing PCS Auto Body Shop at 13801 Triskett Rd in Cleveland to repair my vehicle.” We handle claims with all major national and regional carriers every week and work directly with their adjusters.',
    },
    {
      question: 'What happens if hidden damage is discovered after my car is disassembled?',
      answer:
        'Hidden structural, bracket, bumper-bar, or cooling damage is very common after a collision. We photograph everything, write a clear itemized supplement, and submit it directly to the insurance adjuster for approval before completing the repair.',
    },
    {
      question: 'Does PCS Auto Body require an Assignment of Benefits or Power of Attorney?',
      answer:
        'No. Consistent with Ohio SB 306 (R.C. 1345.82), PCS Auto Body Shop bills standard transparent shop rates, never requires Assignments of Benefits or Powers of Attorney, grants prompt insurer inspection access during business hours, and halts storage charges upon official total-loss notification.',
    },
    {
      question: 'How do free loaner vehicles work if my insurance policy does not include rental coverage?',
      answer:
        'Free loaner vehicles are available on a first-come, first-served basis while your vehicle is in our shop for collision repair. You must carry active full-coverage insurance covering loaner use (PCS Automotive is not responsible for insurance), smoking and vaping are strictly prohibited, and the loaner must be returned promptly when your vehicle is ready.',
    },
  ],
  schemaService: {
    name: 'Insurance Collision Claim Coordination & Ohio Right to Choose Support',
    serviceType: 'Insurance Collision Repair Coordination',
    description:
      'Plain-English Ohio Right to Choose (OAC 3901-1-54), parts disclosure (R.C. 1345.81), and Ohio SB 306 (R.C. 1345.82) collision claim coordination with free estimates and free loaner cars* at PCS Auto Body Shop, 13801 Triskett Rd, Cleveland, OH 44111.',
    shop: 'autoBody',
    offers: [
      {
        '@type': 'Offer',
        name: 'Free Insurance-Independent Collision Estimate',
        price: '0.00',
        priceCurrency: 'USD',
        description:
          'No-obligation written collision estimate and direct adjuster coordination under Ohio OAC 3901-1-54 Mon–Fri 7:30 AM – 5:00 PM.',
      },
    ],
  },
};

export const mechanicDedicatedPages: ServiceLandingData[] = [
  oilChangePage,
  brakeRepairPage,
  mufflerExhaustPage,
  wheelAlignmentPage,
  tiresPage,
  checkEngineDiagnosticsPage,
  steeringSuspensionPage,
  fleetCommercialPage,
];

export const boxTruckCollisionPage: ServiceLandingData = {
  slug: 'box-truck-collision',
  route: '/auto-body/box-truck-collision/',
  shop: 'autoBody',
  title: 'Box Truck & Commercial Van Body Repair Cleveland | PCS Auto Body',
  description:
    'Commercial box truck & work van collision, body, frame & paint repair at 13801 Triskett Rd, Cleveland 44111 — heavy-duty lift bay & free estimates.',
  breadcrumbName: 'Box Truck & Commercial Collision',
  eyebrow: 'PCS Auto Body • 13801 Triskett Rd',
  dropOffBadge: 'Heavy-Duty Lift Bay • All Commercial Insurance Welcome',
  h1Prefix: 'Box Truck & Commercial Van ',
  h1Accent: 'Body & Collision Repair',
  h1Suffix: ' in Cleveland',
  heroLead:
    'A damaged delivery truck or contractor van costs revenue every day it sits off the road. Our 13801 Triskett Rd Auto Body facility houses our heavy-duty lift and spacious collision bays — handling box truck, cargo van, and fleet body, frame, and paint repairs right off I-90 and I-71.',
  priceCards: [
    {
      label: 'Commercial Collision Estimates',
      price: 'FREE',
      sublabel: 'Written damage estimates for commercial insurance or fleet self-pay',
      featured: true,
    },
    {
      label: 'Dedicated Heavy-Duty Bay',
      price: '13801 Triskett Rd',
      sublabel: 'Box trucks, step vans & tall work vans (no heavy Class 8 semis)',
      featured: true,
    },
  ],
  priceFootnote:
    'Free written commercial collision estimates Mon–Fri 7:30 AM – 5:00 PM at 13801 Triskett Rd. Excludes heavy Class 8 semi-trucks and 53-foot trailers. Ohio sales tax and 3% credit card surcharge apply where applicable (0% surcharge on debit cards, prepaid cards, cash, or insurance checks).',
  trustPills: [
    'Heavy-Duty Lift at 13801 Triskett',
    'Ohio Right to Choose (OAC 3901-1-54)',
    '4.8★ (160+ Google Reviews)',
  ],
  directAnswerHeading: 'Where Can Cleveland Businesses Get Box Truck and Commercial Van Body Repair?',
  directAnswerBody:
    'PCS Auto Body Shop at 13801 Triskett Rd, Cleveland, OH 44111 performs collision, body, frame, and paint repair for commercial box trucks, delivery trucks, contractor work vans, and local business fleets. Equipped with our heavy-duty lift and full structural frame shop, we handle cab and front-end damage, bumpers, fenders, doors, cargo-box corner and panel damage, and color-matched refinishing — working directly with all major commercial auto insurance carriers. Call (216) 251-4242 Mon–Fri 7:30 AM – 5:00 PM.',
  summaryRows: [
    { label: 'Commercial Vehicles Repaired', value: 'Box trucks, cube vans, cargo vans, contractor vans & fleet trucks' },
    { label: 'Facility Advantage', value: 'Heavy-duty lift & full structural frame shop at 13801 Triskett Rd' },
    { label: 'Not Serviced', value: 'Heavy Class 8 semi-trucks and 53-foot commercial trailers' },
    { label: 'Insurance & Self-Pay', value: 'All commercial carriers welcome (Ohio OAC 3901-1-54 & SB 306)' },
    { label: 'Location & Direct Phone', value: '13801 Triskett Rd, Cleveland 44111 • (216) 251-4242' },
    { label: 'Mechanical Partner Across St.', value: '13920 Triskett Rd handles box-truck mechanical work too' },
  ],
  featuresEyebrow: 'Built for Greater Cleveland Delivery & Trade Fleets',
  featuresHeading: 'Box Truck, Work Van & Commercial Collision Capabilities',
  featuresIntro:
    'Most passenger-car body shops turn tall commercial vans and box trucks away at the door. Our 13801 Triskett Rd body shop has the bay clearance, heavy-duty lift, and structural tools to get your fleet back to work.',
  features: [
    {
      title: 'Cab, Bumper, Fender & Front-End Collision Repair',
      description:
        'Repair and replace damaged commercial truck cabs, hoods, steel or composite bumpers, fenders, grilles, headlights, mirrors, and side steps to restore safe fleet operation.',
      badge: 'Box Trucks & Vans',
    },
    {
      title: 'Cargo Box Corners, Panels & Door Damage',
      description:
        'Low-clearance bridge scrapes, loading-dock corner impacts, side panel dents, and damaged rear or cab doors inspected and restored cleanly so weather stays out of your cargo.',
      badge: 'Dock & Clearance Hits',
    },
    {
      title: 'Heavy-Duty Lift & Structural Frame Straightening',
      description:
        'Our 13801 Triskett Rd building houses our heavy-duty lift alongside our in-house structural frame shop, letting technicians inspect and repair heavier commercial chassis accurately.',
      badge: 'Heavy-Duty Lift',
    },
    {
      title: 'Commercial Paint Matching & Refinishing',
      description:
        'Clean factory-white and fleet-color refinishing, panel blending, and clear-coat work so your company trucks stay sharp and professional on Cleveland customer calls.',
    },
    {
      title: 'Commercial Insurance & Direct Adjuster Work',
      description:
        'We coordinate written estimates, photo supplements, and approvals directly with all major commercial auto insurers — following Ohio Right to Choose (OAC 3901-1-54) and Ohio SB 306 (R.C. 1345.82).',
      badge: 'Free Estimates',
    },
    {
      title: 'Mechanical Support Right Across Triskett Road',
      description:
        'If a collision also bent suspension, exhaust, or mechanical components on your box truck or work van, our 13920 Triskett Rd Mechanic Shop is right across the street.',
    },
  ],
  termsHeading: 'Commercial Collision Estimates, Scope & Undrivable Truck Drop-Off',
  termsParagraphs: [
    'All commercial box truck and work van collision estimates are free at 13801 Triskett Rd Monday through Friday, 7:30 AM – 5:00 PM. Call (216) 251-4242 ahead of bringing in a tall box truck so our team can confirm dimensions and bay clearance. We do not perform collision repair on heavy Class 8 semi-trucks or 53-foot commercial trailers.',
    'Consistent with Ohio law (OAC 3901-1-54, ORC § 2913.47, and Ohio SB 306 / R.C. 1345.82), you choose your licensed collision shop, we bill transparently at standard shop rates without requiring Assignments of Benefits or Powers of Attorney, and we coordinate directly with your commercial carrier. If your vehicle is not drivable, we offer an independent third-party referral to Kufner Towing Inc. — (216) 529-3320 (24/7, 3775 Ridge Rd, Cleveland, OH 44144) — customers call and pay Kufner directly or coordinate delivery to 13801 Triskett Rd during business hours, and an after-hours night drop-box / key drop is also available (PCS Automotive does not provide company-operated or complimentary towing).',
  ],
  relatedHeading: 'Other Services at PCS Auto Body (13801 Triskett Rd)',
  relatedLinks: [
    {
      title: 'Collision Repair & Frame Shop',
      subtitle: 'Passenger cars, SUVs & pickup trucks — in-house frame shop & paint.',
      href: '/auto-body/collision-repair/',
    },
    {
      title: 'Ohio Right to Choose & Insurance Guide',
      subtitle: 'Plain-English OAC 3901-1-54, parts disclosure & SB 306 claim rights.',
      href: '/auto-body/ohio-right-to-choose-insurance/',
    },
    {
      title: 'Ohio Road-Salt Undercoating ($800+ Cars)',
      subtitle: 'Shield frames and rockers from harsh Northeast Ohio salt.',
      href: '/auto-body/undercoating/',
    },
    {
      title: 'Inside & Outside Detailing (From $250)',
      subtitle: 'Full interior & exterior clean for cars ($250+) and trucks/SUVs ($350–$500).',
      href: '/auto-body/detailing/',
    },
  ],
  faqHeading: 'Box Truck & Commercial Body Repair FAQs — Cleveland, OH 44111',
  faqs: [
    {
      question: 'What commercial vehicles can PCS Auto Body repair at 13801 Triskett Rd?',
      answer:
        'Our 13801 Triskett Rd facility (which houses our heavy-duty lift and structural frame bays) handles collision, body, frame, and paint repairs for commercial box trucks, cube vans, cargo and contractor vans, pickup fleets, and wheelchair-accessible transport vans. We do not service heavy Class 8 semi-trucks or 53-foot trailers.',
    },
    {
      question: 'Can you repair loading-dock corner hits, box panels, and cab damage on box trucks?',
      answer:
        'Yes. We inspect and repair front-end collisions, damaged bumpers, fenders, hoods, mirrors, doors, and common cargo-box corner and panel impacts. Call (216) 251-4242 with your truck dimensions to arrange a free written estimate.',
    },
    {
      question: 'Do you work with commercial auto insurance carriers and fleet self-pay accounts?',
      answer:
        'Yes. We coordinate estimates, photo documentation, and supplements directly with all major commercial insurance carriers under Ohio Right to Choose (OAC 3901-1-54) and also write upfront estimates for fleet self-pay repairs.',
    },
    {
      question: 'Should I call ahead before bringing a box truck for a free estimate?',
      answer:
        'Yes. Calling (216) 251-4242 Monday through Friday, 7:30 AM – 5:00 PM lets our 13801 Triskett Rd team confirm your box height/length and schedule bay access promptly so your driver is not kept waiting.',
    },
    {
      question: 'What if my box truck needs mechanical repair in addition to body work?',
      answer:
        'PCS Automotive operates our dedicated Mechanic Shop right across the street at 13920 Triskett Rd ((216) 251-3130), handling mechanical fleet maintenance, brakes, tires, suspension, and exhaust for work vans and box trucks.',
    },
  ],
  schemaService: {
    name: 'Box Truck & Commercial Van Collision, Frame & Paint Repair',
    serviceType: 'Commercial Auto Body and Collision Repair',
    description:
      'Commercial box truck, cube van, work van, and business fleet collision, body, structural frame, and paint repair at PCS Auto Body Shop, 13801 Triskett Rd, Cleveland, OH 44111 (heavy-duty lift bay; excludes heavy Class 8 semi-trucks).',
    shop: 'autoBody',
    offers: [
      {
        '@type': 'Offer',
        name: 'Free Commercial Box Truck & Van Collision Estimate',
        price: '0.00',
        priceCurrency: 'USD',
        description:
          'Free written collision estimates for commercial box trucks, work vans, and fleet vehicles at 13801 Triskett Rd Mon–Fri 7:30 AM – 5:00 PM.',
      },
    ],
  },
};

export const autoBodyDedicatedPages: ServiceLandingData[] = [
  collisionRepairPage,
  boxTruckCollisionPage,
  undercoatingPage,
  detailingPage,
  ohioRightToChoosePage,
];
