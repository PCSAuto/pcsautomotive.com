export interface ServiceItem {
  name: string;
  description: string;
  highlight?: string;
  detailHref?: string;
  detailLabel?: string;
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
          'Conventional oil, lube, and filter service with fluid levels checked and topped off. Up to 5 quarts; anything over 5 quarts is +$10 per additional quart. Specialty oil/filters, Ohio sales tax, and 3% credit card fee extra where applicable (no fee on debit or cash). Walk-ins limited — drop-off recommended.',
        highlight: '$50 • Up to 5 Qt',
        detailHref: '/services/oil-change/',
        detailLabel: 'Oil Change Details & FAQs',
      },
      {
        name: 'Full Synthetic Oil Change — $75',
        description:
          'Full synthetic oil and filter service engineered for high-mileage and Cleveland winter protection, with fluid top-off included. Up to 5 quarts; anything over 5 quarts is +$10 per additional quart. Specialty oil/filters, Ohio sales tax, and 3% credit card fee extra where applicable (no fee on debit or cash). Walk-ins limited — drop-off recommended.',
        highlight: '$75 • Up to 5 Qt',
        detailHref: '/services/oil-change/',
        detailLabel: 'Full Synthetic Oil Details',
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
          'Multi-point safety inspections and wiper blade installation to keep your daily driver safe in Northeast Ohio weather.',
        highlight: 'Free Inspections',
      },
      {
        name: 'Free Standard Bulb Replacement',
        description:
          'Free Standard Bulb Replacement (standard incandescent/halogen bulbs only; excludes specialty LED/HID assemblies and bumper/housing removal) at our 13920 Triskett Rd Mechanic Shop.',
        highlight: 'Free • Standard Bulbs',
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
          'Standard disc brake pads & rotors replacement: $375 per axle for most cars and $475 per axle for most SUVs & trucks (front or rear). Excludes rear drum brakes, 3/4-ton+/heavy-duty/commercial vehicles, European/luxury/performance brake systems, captive hub-style rotors, rear Electronic Parking Brake (EPB) service if applicable, and additional parts (calipers, brackets, slide pins, lines/hoses, bearings, or brake fluid flush — quoted before work begins). Excludes Ohio sales tax & 3% credit card fee (0% debit/cash). Drop-off recommended; see Service Policies.',
        highlight: '$375 / $475 Axle',
        detailHref: '/services/brake-repair/',
        detailLabel: 'Brake Repair Pricing & FAQs',
      },
      {
        name: 'New Tire Sales & Installation, Free Air & Free Tire Repair',
        description:
          'New Tire Sales & Installation — all major brands ordered via distributors (new tires only; no used tires, no mobile tire service), plus tire mounting, balancing, and rotations, FREE air checks, and FREE flat tire repair (plugging on repairable tread punctures — and if needed, we will even remount the tire on the rim). Because pulling a wheel requires an open bay and our bays stay busy, drop-off is recommended.',
        highlight: 'New Tires • Free Repair',
        detailHref: '/services/tires/',
        detailLabel: 'Tires & Free Flat Repair',
      },
      {
        name: 'Wheel Alignments — $150',
        description:
          'Precision wheel alignment for most passenger cars, SUVs, and light-duty trucks — $150 (drop-off required; walk-in waits not available). Requires sound steering and suspension components; worn tie rods, ball joints, control arms, wheel bearings, severely seized adjusters/camber bolts, 3/4-ton+/heavy-duty or lifted/modified suspensions, specialty shim kits, or ADAS steering-angle recalibration are inspected and quoted separately before work begins. Excludes Ohio sales tax & 3% credit card fee (0% debit/cash).',
        highlight: '$150 • Drop-Off',
        detailHref: '/services/wheel-alignment/',
        detailLabel: 'Wheel Alignment Details',
      },
      {
        name: 'Shocks, Struts, CV Axles & Hub Bearings',
        description:
          'Complete steering, suspension, and drivetrain wear-item replacement to eliminate clunks, vibrations, and uneven tire wear.',
        detailHref: '/services/steering-suspension/',
        detailLabel: 'Steering & Suspension Guide',
      },
    ],
  },
  {
    id: 'diagnostics-drivetrain',
    shortLabel: 'Diagnostics, Muffler & Engine',
    eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
    title: 'Diagnostics, Exhaust, Engine, Transmission & Climate',
    shop: 'autoRepair',
    summary:
      'Accurate root-cause troubleshooting before you spend a dime. We service domestic and import vehicles with fast turnaround times.',
    items: [
      {
        name: 'Free Check-Engine Diagnostics',
        description:
          'Free check-engine code scanning and initial inspections so you know what your vehicle needs before authorizing work. Extended electrical or teardown diagnostics, if needed, are quoted in advance.',
        highlight: 'Free Scans',
        detailHref: '/services/check-engine-diagnostics/',
        detailLabel: 'Check-Engine Diagnostics Guide',
      },
      {
        name: 'Free Pre-Purchase Used-Car Inspection',
        description:
          'Buying a used car, SUV, or truck? Get a FREE 2-shop Pre-Purchase Used-Car Inspection combining a mechanical lift underside check at 13920 Triskett Rd with a body, frame, and rust check across the street at 13801 Triskett Rd. Call (216) 251-3130 ahead — appointment required Mon–Fri 7:30 AM – 5:00 PM.',
        highlight: 'FREE • 2-Shop Check',
        detailHref: '/services/check-engine-diagnostics/',
        detailLabel: 'Pre-Purchase Inspection Details',
      },
      {
        name: 'Muffler, Exhaust & Catalytic Converter Repair',
        description:
          'Exhaust leak repair, rusted pipe replacement, mufflers, flex pipes, welded exhaust work, and catalytic converter diagnostics with free check-engine scanning.',
        highlight: 'Free Check-Engine Scan',
        detailHref: '/services/muffler-exhaust/',
        detailLabel: 'Muffler & Exhaust Guide',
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
        name: 'Heating & Air Conditioning (A/C)',
        description:
          'A/C recharge, compressor and condenser repairs, heater cores, and blower motors for year-round Cleveland comfort.',
      },
    ],
  },
  {
    id: 'fleet-commercial',
    shortLabel: 'Fleets & Wheelchair-Lift',
    eyebrow: 'Mechanic Shop • 13920 Triskett Rd',
    title: 'Commercial Fleets, Box Trucks & Wheelchair-Lift Vehicles',
    shop: 'autoRepair',
    summary:
      'Downtime costs money and disrupts essential transportation. Our staffed Triskett Road mechanical bays handle commercial and mobility vehicles many neighborhood shops turn away.',
    items: [
      {
        name: 'Wheelchair-Lift & Accessibility Vehicles',
        description:
          'Experienced maintenance and repair for wheelchair-accessible vans and mobility transport vehicles.',
        detailHref: '/services/fleet-commercial/',
        detailLabel: 'Commercial Fleet & Mobility Guide',
      },
      {
        name: 'Box Trucks & Commercial Work Vehicles',
        description:
          'Mechanical maintenance, brakes, tires, suspension, and exhaust repair built for commercial duty cycles.',
        detailHref: '/services/fleet-commercial/',
        detailLabel: 'Commercial Fleet & Box Trucks',
      },
      {
        name: 'Business Fleet Mechanical Maintenance',
        description:
          'Keep your local work fleet running safely with oil changes, brakes, tires, diagnostics, and preventative inspections at 13920 Triskett Rd.',
      },
      {
        name: 'Priority Fleet Drop-Off & Written Estimates',
        description:
          'Dedicated weekday drop-off coordination and upfront written estimates under Ohio OAC 109:4-3-13 to keep your drivers moving.',
      },
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const servicesFaqs: FaqItem[] = [
  {
    question: 'How much are oil changes at PCS Automotive?',
    answer:
      'At our 13920 Triskett Rd Mechanic Shop, Standard Oil Changes are $50 and Full Synthetic Oil Changes are $75 (up to 5 quarts; +$10 per additional quart over 5 quarts). Specialty oil/filters, Ohio sales tax, and the 3% credit card surcharge (0% surcharge on debit cards, prepaid cards, cash, or Snap Loan invoices) are extra where applicable. Walk-ins are limited — drop-off is recommended.',
  },
  {
    question: 'What is included in your $375 / $475 brake pads and rotors service?',
    answer:
      'Standard front or rear disc brake pads and rotors replacement is $375 per axle for most cars and $475 per axle for most SUVs and trucks, including PCS-supplied pads, two rotors, and standard installation labor. Rear drum brakes, 3/4-ton+/heavy-duty/commercial vehicles, European/luxury/performance brake systems, captive hub-style rotors, rear Electronic Parking Brake (EPB) service if applicable, and extra parts (calipers, brackets, lines, bearings, or brake fluid flush) are inspected and quoted separately before work begins.',
  },
  {
    question: 'Do I need to drop off my vehicle for a $150 wheel alignment?',
    answer:
      'Yes. Wheel alignments are $150 for most passenger cars, SUVs, and light-duty trucks and require drop-off (walk-in waits are not available). Alignment requires sound steering and suspension components; worn or seized tie rods, ball joints, control arms, bearings, adjusters, heavy-duty or lifted suspensions, specialty shim kits, or ADAS steering-angle recalibration are inspected and quoted separately before work begins.',
  },
  {
    question: 'Are check-engine diagnostics, flat tire repair, and standard bulb replacement really free?',
    answer:
      'Yes, at our 13920 Triskett Rd Mechanic Shop: check-engine code scanning and initial inspections are free (extended electrical or teardown diagnostics are quoted in advance); air checks and flat tire repair on repairable tread punctures are free (drop-off recommended); and Free Standard Bulb Replacement covers standard incandescent/halogen bulbs only (excludes specialty LED/HID assemblies and bumper/housing removal).',
  },
  {
    question: 'What warranty covers repairs at PCS Automotive?',
    answer:
      'Qualifying repairs performed by PCS Automotive are covered by our 12-month / 12,000-mile parts and labor warranty (whichever comes first). Normal wear items are excluded; see our Service Policies page for complete details.',
  },
  {
    question: 'Are free loaner vehicles or financing available for mechanical repairs?',
    answer:
      'Yes. Free loaner vehicles are available on a first-come, first-served basis while your vehicle is in our shop (active full-coverage insurance covering loaner use required — PCS Automotive is not responsible for insurance; strictly no smoking or vaping; prompt return when your vehicle is ready). Flexible Snap Loan financing is also available for qualifying repairs at 13920 Triskett Rd, with 0% credit card surcharge on Snap Loan invoices.',
  },
  {
    question: 'How does the Free Pre-Purchase Used-Car Inspection work?',
    answer:
      'Before you buy a used vehicle, PCS Automotive offers a Free Pre-Purchase Used-Car Inspection covering both shops: a mechanical lift underside inspection at 13920 Triskett Rd plus a body, frame, and rust check at 13801 Triskett Rd. Please call (216) 251-3130 ahead — an appointment is required Monday through Friday, 7:30 AM – 5:00 PM.',
  },
  {
    question: 'Do you offer a First Responders, Healthcare, or Military discount?',
    answer:
      'Yes. First responders, police, fire, EMS, nurses, doctors, and military personnel receive 10% off total invoice (no dollar cap) when presenting a valid ID or badge at drop-off. Applies across both 13920 Mechanic and 13801 Auto Body on all customer-pay invoices — including fixed-price oil changes ($50/$75), brake pads & rotors ($375/$475), and tires. Strictly excludes insurance deductibles and insurance-paid collision claims (ORC § 2913.47).',
  },
  {
    question: 'Do you offer an after-hours night key drop or towing referrals?',
    answer:
      'Yes. Both 13920 and 13801 Triskett Rd have an after-hours night drop-box / key drop for early or evening drop-offs. If your vehicle needs a tow, we provide an independent third-party referral to Kufner Towing Inc. — (216) 529-3320 (24/7, 3775 Ridge Rd, Cleveland, OH 44144). Customers call and pay Kufner Towing Inc. directly or coordinate delivery with our shop during business hours (Mon–Fri 7:30 AM – 5:00 PM); PCS Automotive does not provide company-operated or complimentary towing.',
  },
];

export const autoBodyFaqs: FaqItem[] = [
  {
    question: 'Do I have to use the body shop my insurance company recommends in Ohio?',
    answer:
      'No. Under Ohio law, you have the right to choose any licensed collision repair facility you trust. Even if your insurer suggests a preferred shop, you can bring your vehicle directly to PCS Auto Body at 13801 Triskett Rd and we will work directly with your insurance adjuster.',
  },
  {
    question: 'How do free loaner cars work while my car is in the body shop?',
    answer:
      'We keep a fleet of free loaner cars available on a first-come, first-served basis for customers whose vehicles are in our shop — even if your insurance policy does not include rental coverage. You must carry active full-coverage insurance that covers driving a loaner vehicle (PCS Automotive is not responsible for insurance coverage), smoking and vaping are strictly prohibited, and the loaner must be returned promptly when repairs are complete and your vehicle is ready for pickup. Call (216) 251-4242 to check availability when scheduling your drop-off.',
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
      'We offer complete interior and exterior detailing — including deep interior cleaning, exterior wash/polish, and post-winter salt and grime cleanup. Cars start at $250 (most cars are $250; heavy soil or major cleanup jobs are quoted in advance) and Trucks & SUVs are $350–$500 based on size and condition. Ohio sales tax and a 3% credit card surcharge (no fee on debit or cash) apply where applicable. Drop-off is recommended — call (216) 251-4242 to schedule.',
  },
  {
    question: 'Can you help if my vehicle is not drivable after an accident?',
    answer:
      'If your vehicle is not drivable after an accident, call us at (216) 251-4242 during business hours (Mon–Fri 7:30 AM – 5:00 PM) to coordinate delivery to 13801 Triskett Rd, or use our after-hours night drop-box / key drop. For towing, we offer an independent third-party referral to Kufner Towing Inc. — (216) 529-3320 (24/7, 3775 Ridge Rd, Cleveland, OH 44144). Customers call and pay Kufner Towing Inc. directly or coordinate delivery with our shop during business hours; PCS Automotive does not provide company-operated or complimentary towing.',
  },
  {
    question: 'Do you offer a First Responders, Healthcare, or Military discount on body shop work?',
    answer:
      'Yes. First responders, police, fire, EMS, nurses, doctors, and military personnel with a valid ID or badge at drop-off receive 10% off total invoice (no dollar cap) on all customer-pay invoices — including out-of-pocket body work, undercoating, and detailing at 13801 Triskett Rd. In compliance with ORC § 2913.47, this discount strictly excludes insurance deductibles and insurance-paid collision claims.',
  },
];
