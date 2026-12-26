export interface ServiceItem {
  name: string;
  description: string;
  highlight?: string;
}

export interface ServiceCategory {
  id: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  shop: 'autoRepair' | 'autoBody' | 'both';
  summary: string;
  items: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'oil-maintenance',
    shortLabel: 'Oil & Maintenance',
    eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
    title: 'Oil Changes & Preventative Maintenance',
    shop: 'autoRepair',
    summary:
      'Skip quick-lube upsells and get thorough preventative maintenance from experienced Cleveland mechanics. Because our bays stay busy, walk-ins are limited and drop-off is recommended.',
    items: [
      {
        name: 'Standard Oil Change — $50',
        description:
          'Conventional oil, lube, and filter service with fluid levels checked and topped off. Up to 5 quarts; specialty filters or oil extra if applicable. Walk-ins limited — drop-off recommended.',
        highlight: '$50 • Drop-Off',
      },
      {
        name: 'Full Synthetic Oil Change — $75',
        description:
          'Full synthetic oil and filter service engineered for high-mileage and Cleveland winter protection, with fluid top-off included. Up to 5 quarts; specialty filters or oil extra if applicable.',
        highlight: '$75 • Drop-Off',
      },
      {
        name: 'Batteries & Charging System',
        description:
          'Battery load testing, replacement, and alternator/starter diagnostics to keep you starting strong through Cleveland winters.',
      },
      {
        name: 'Cooling System Drain & Fill',
        description:
          'Antifreeze drain-and-fill service, thermostat and hose checks to prevent summer overheating and winter freeze damage.',
      },
      {
        name: 'Preventative Inspections & Wiper Blades',
        description:
          'Multi-point safety inspections, bulbs, and wiper blade installation to keep your daily driver safe in Northeast Ohio weather.',
        highlight: 'Free Inspections',
      },
      {
        name: 'Belts, Hoses & Filter Maintenance',
        description:
          'Serpentine belts, radiator hoses, engine air filters, and cabin air filters replaced before wear turns into a roadside breakdown.',
      },
    ],
  },
  {
    id: 'brakes-tires',
    shortLabel: 'Brakes, Tires & Alignments',
    eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
    title: 'Brakes, Tires, Alignments & Suspension',
    shop: 'autoRepair',
    summary:
      'Reliable stopping power, straight tracking, and smooth handling for Northeast Ohio potholes and winter roads — servicing both passenger cars and trucks.',
    items: [
      {
        name: 'Brakes, Pads & Rotors (Cars & Trucks)',
        description:
          'Complete front and rear brake pad and rotor replacement, rear brake cleaning & adjustment, calipers, and brake line service.',
      },
      {
        name: 'Tires, Free Air & Free Tire Repair',
        description:
          'Competitive tire pricing, tire mounting and rotations, complimentary air checks, and FREE flat tire repair (plugging on repairable tread punctures — and if needed, we will even remount the tire on the rim). Because pulling a wheel requires an open bay and our bays stay busy, drop-off is recommended for tire repair.',
        highlight: 'Free Air & Repair',
      },
      {
        name: 'Wheel Alignments',
        description:
          'Precision alignment service to extend tire life, improve fuel economy, and keep your steering tracking straight.',
      },
      {
        name: 'Shocks, Struts, CV Axles & Hub Bearings',
        description:
          'Complete steering, suspension, and drivetrain wear-item replacement to eliminate clunks, vibrations, and uneven tire wear.',
      },
    ],
  },
  {
    id: 'diagnostics-drivetrain',
    shortLabel: 'Diagnostics & Engine',
    eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
    title: 'Diagnostics, Engine, Transmission & Climate',
    shop: 'autoRepair',
    summary:
      'Accurate root-cause troubleshooting before you spend a dime. We service domestic and import vehicles with fast turnaround times.',
    items: [
      {
        name: 'Free Diagnostics & Check Engine Light Scans',
        description:
          'Full diagnostic scanning and inspection at zero cost so you know exactly what your vehicle needs before authorizing work.',
        highlight: 'Always Free',
      },
      {
        name: 'Transmission Service & Repair',
        description:
          'Transmission diagnostics, fluid maintenance, and repair to restore smooth, dependable shifting.',
      },
      {
        name: 'Complete Tune-Ups & Engine Repair',
        description:
          'Spark plugs, ignition coils, fuel system service, sensors, and major mechanical engine repairs.',
      },
      {
        name: 'Exhaust, Muffler & Catalytic Converter',
        description:
          'Exhaust leak repair, mufflers, pipes, and converter-back exhaust replacement.',
      },
      {
        name: 'Heating & Air Conditioning (A/C)',
        description:
          'A/C recharge, compressor and condenser repairs, heater cores, and blower motors for year-round Cleveland comfort.',
      },
    ],
  },
  {
    id: 'fleet-commercial',
    shortLabel: 'Fleets & Wheelchair-Lift',
    eyebrow: 'Both Triskett Rd Facilities',
    title: 'Commercial Fleets, Box Trucks & Wheelchair-Lift Vehicles',
    shop: 'both',
    summary:
      'Downtime costs money and disrupts essential transportation. Our staffed mechanical and body bays handle specialty vehicles many neighborhood shops turn away.',
    items: [
      {
        name: 'Wheelchair-Lift & Accessibility Vehicles',
        description:
          'Experienced maintenance and repair for wheelchair-accessible vans and mobility transport vehicles.',
      },
      {
        name: 'Box Trucks & Commercial Work Vehicles',
        description:
          'Mechanical maintenance, brakes, tires, suspension, and collision repair built for commercial duty cycles.',
      },
      {
        name: 'Business Fleet Maintenance & Body Care',
        description:
          'Keep your entire fleet running and looking sharp with mechanical repair, collision work, and detailing under one roof.',
      },
      {
        name: 'Towing & Pick-Up / Drop-Off Support',
        description:
          'Towing and pick-up/drop-off options available upon request to keep your drivers and business moving.',
      },
    ],
  },
  {
    id: 'body-undercoating-detailing',
    shortLabel: 'Body, Undercoating & Detailing',
    eyebrow: 'Body Shop & Detailing • 13801 Triskett Rd',
    title: 'Collision Repair, Undercoating & Inside/Outside Detailing',
    shop: 'autoBody',
    summary:
      'Dedicated body, frame, paint, rust-protection, and detailing facility right across Triskett Road from our mechanic shop.',
    items: [
      {
        name: 'Complete Collision Repair & Auto Body Paint',
        description:
          'Dent repair, panel replacement, bumper repair, and factory-matched paint refinishing with fast turnaround times.',
        highlight: 'Free Estimates',
      },
      {
        name: 'Full Structural Frame Shop',
        description:
          'In-house frame straightening and structural alignment to restore factory safety tolerances after a collision.',
      },
      {
        name: 'Undercoating (Ohio Road-Salt Protection)',
        description:
          'Thorough undercarriage rust protection designed to shield frames, rockers, and brake lines from harsh Northeast Ohio road salt.',
        highlight: 'Cleveland Essential',
      },
      {
        name: 'Inside & Outside Detailing (Cars & Trucks)',
        description:
          'Full interior and exterior deep clean, post-winter salt and grime cleanup, and showroom-quality polish for cars, SUVs, and trucks.',
      },
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const autoBodyFaqs: FaqItem[] = [
  {
    question: 'Do I have to use the body shop my insurance company recommends in Ohio?',
    answer:
      'No. Under Ohio law, you have the right to choose any licensed collision repair facility you trust. Even if your insurer suggests a preferred shop, you can bring your vehicle directly to PCS Auto Body at 13801 Triskett Rd and we will work directly with your insurance adjuster.',
  },
  {
    question: 'Can PCS Auto Body help cover my insurance deductible?',
    answer:
      'Yes. PCS Auto Body covers up to $500 of your insurance deductible on qualifying collision repair claims. Bring your vehicle to 13801 Triskett Rd for a free written estimate or call (216) 251-4242 to confirm eligibility on your claim.',
  },
  {
    question: 'How do free loaner cars work while my car is in the body shop?',
    answer:
      'We keep a fleet of free loaner cars available for customers whose vehicles are in our shop — even if your insurance policy does not include rental car coverage. Full coverage insurance is required, and loaners are subject to availability. Call (216) 251-4242 to reserve one when scheduling your drop-off.',
  },
  {
    question: 'Are collision estimates and inspections really free?',
    answer:
      'Yes. All collision estimates and damage inspections at 13801 Triskett Rd are completely free with zero obligation. Call (216) 251-4242 or stop by Monday through Friday, 7:30 AM – 5:00 PM.',
  },
  {
    question: 'Why does my vehicle need undercoating in Cleveland?',
    answer:
      'Northeast Ohio winter road salt eats away at frames, rocker panels, subframes, and brake lines quickly — and standard tunnel car washes do not reach underneath effectively. Our dedicated undercoating service protects your undercarriage before rust spreads.',
  },
  {
    question: 'What is included in Inside & Outside Detailing?',
    answer:
      'We offer complete interior and exterior detailing for cars, SUVs, and trucks — including deep interior cleaning, exterior wash/polish, and post-winter salt and grime cleanup. Because our detailing bays stay busy, drop-off is recommended. Call (216) 251-4242 for a quote based on vehicle size and condition.',
  },
  {
    question: 'Can you help if my vehicle is not drivable after an accident?',
    answer:
      'Yes. Towing is available upon request — call our Body Shop at (216) 251-4242 and we will help coordinate getting your vehicle safely to 13801 Triskett Rd.',
  },
];
