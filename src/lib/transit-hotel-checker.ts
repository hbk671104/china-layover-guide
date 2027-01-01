import {
  LAYOVER_BANDS,
  getAirlineRule,
  type AirlineId,
  type HubRule,
  type LayoverBand,
} from '../data/transit-hotel-rules';

export type TransitHotelStatus = 'eligible' | 'needs-review' | 'not-eligible';

export interface TransitHotelInput {
  airlineId: AirlineId;
  hubCode: string;
  layoverBand: LayoverBand;
  singleTicketOperatedByCarrier: boolean;
  isOvernight: boolean;
  advanceBooked: boolean;
  isDiscountOrAwardOrOta: boolean;
  canEnterChina: boolean;
}

export interface TransitHotelAction {
  href: string;
  label: string;
}

export interface TransitHotelFact {
  label: string;
  value: string;
}

export interface TransitHotelResult {
  status: TransitHotelStatus;
  headline: string;
  reasons: string[];
  quickFacts: TransitHotelFact[];
  primaryAction: TransitHotelAction;
  secondaryAction: TransitHotelAction;
  disclaimers: string[];
}

const DEFAULT_DISCLAIMERS = [
  'Airline transit hotel quotas, fare floors, and excluded booking classes change without much notice. Always verify your exact 13-digit ticket number in the carrier app or hotline immediately after booking.',
  'All mainland Chinese airline free transit hotels sit landside outside immigration control. Entry eligibility (240-hour visa-free transit, 30-day visa-free entry, or a visa) is always the passenger’s responsibility.',
];

function getPaidBackupAction(hub: HubRule | undefined): TransitHotelAction {
  if (hub?.paidHotelGuideUrl && hub?.paidHotelGuideLabel) {
    return { href: hub.paidHotelGuideUrl, label: hub.paidHotelGuideLabel };
  }
  return {
    href: '/guides/china-airline-layover-hotel/#booking-options',
    label: 'Compare paid China airport hotels',
  };
}

export function checkTransitHotelEligibility(input: TransitHotelInput): TransitHotelResult {
  const airline = getAirlineRule(input.airlineId);
  const hub = airline.hubs.find((item) => item.code === input.hubCode);
  const band = LAYOVER_BANDS.find((item) => item.id === input.layoverBand) ?? LAYOVER_BANDS[2];

  const paidBackup = getPaidBackupAction(hub);
  const quickFacts: TransitHotelFact[] = [
    { label: 'Ticket stock', value: `${airline.ticketPrefix}-xxx (${airline.iata})` },
    { label: 'Eligible window', value: airline.windowSummary },
    { label: 'Booking rule', value: airline.advanceCutoffLabel },
    { label: 'Airport desk', value: airline.deskLocation },
  ];

  // 1. Taiwan's China Airlines (CI) confusion check
  if (airline.isTaiwanCarrier) {
    return {
      status: 'not-eligible',
      headline: 'China Airlines (Taiwan, CI) does not give a free hotel for ordinary long layovers',
      reasons: [
        'China Airlines (CI) is Taiwan’s carrier based in Taipei (TPE), not a mainland Chinese airline (Air China is CA, based in Beijing).',
        'Ordinary long connections at Taipei do not receive an automatic free hotel night. Instead, qualifying 7–24h transit passengers can book a free half-day Taipei tour 10–45 days ahead, or book a separate Discover Taiwan stopover itinerary.',
        'If your ticket is actually on Air China (CA), China Eastern (MU), or China Southern (CZ), switch the airline selector above to check mainland free-hotel rules.',
      ],
      quickFacts,
      primaryAction: { href: airline.guideUrl, label: airline.guideLabel },
      secondaryAction: { href: '/guides/air-china-free-transit-hotel/', label: 'Did you mean Air China (CA)?' },
      disclaimers: [
        'Taiwan operates its own entry rules separate from mainland China’s 240-hour visa-free transit policy.',
      ],
    };
  }

  // 2. Hard disqualifier: cannot legally enter China (all airline hotels are landside)
  if (!input.canEnterChina) {
    return {
      status: 'not-eligible',
      headline: `You cannot reach ${airline.name}’s free hotel without clearing immigration`,
      reasons: [
        `Every ${airline.name} partner transit hotel sits landside outside Chinese border control. Without valid entry permission, border officers will keep you airside.`,
        'First check whether your passport qualifies for China’s 240-hour visa-free transit (57 countries, 65 ports) or 30-day visa-free entry before giving up on leaving the terminal.',
        'If you must remain airside, stick to airside hourly rest lounges or sleep pods inside the international transit zone (such as PEK T3E Gate E10, PVG airside pods, or CAN T2 Aerotel).',
      ],
      quickFacts,
      primaryAction: { href: '/transit-visa/', label: 'Check 240-hour visa-free eligibility' },
      secondaryAction: paidBackup,
      disclaimers: DEFAULT_DISCLAIMERS,
    };
  }

  // 3. Hard disqualifier: separate tickets or partner codeshare
  if (!input.singleTicketOperatedByCarrier) {
    return {
      status: 'not-eligible',
      headline: `Separate tickets or codeshares disqualify you from ${airline.name}’s free hotel`,
      reasons: [
        `${airline.name} requires both connecting segments to sit on one single through-ticket (prefix ${airline.ticketPrefix}) operated by ${airline.name} itself.`,
        'Two separately purchased tickets, even on the same airline, or itineraries with a partner-operated codeshare leg are routinely rejected at verification.',
        'Skip the carrier app loop and book a dedicated airside or 5-minute shuttle airport hotel directly so you are not stranded after landing.',
      ],
      quickFacts,
      primaryAction: paidBackup,
      secondaryAction: { href: airline.guideUrl, label: airline.guideLabel },
      disclaimers: DEFAULT_DISCLAIMERS,
    };
  }

  // 4. Unlisted or unsupported hub
  if (!hub || hub.tier === 'none') {
    return {
      status: 'not-eligible',
      headline: `${hub ? hub.label : 'This airport'} is not covered by ${airline.name}’s standard free transit hotel`,
      reasons: [
        hub?.note ??
          `${airline.name} restricts complimentary transit hotels to specific hub airports rather than every city it flies to.`,
        `Eligible ${airline.name} hubs include: ${airline.hubs
          .filter((item) => item.tier === 'standard')
          .map((item) => item.label)
          .join(', ')}.`,
        'Plan to book your own airport hotel (or confirm directly with the airline whether a temporary seasonal promo applies).',
      ],
      quickFacts,
      primaryAction: paidBackup,
      secondaryAction: { href: airline.guideUrl, label: airline.guideLabel },
      disclaimers: DEFAULT_DISCLAIMERS,
    };
  }

  // 5. Discount-only hub (Hainan Airlines at PEK)
  if (hub.tier === 'discount-only') {
    return {
      status: 'needs-review',
      headline: `${airline.name} at ${hub.label} offers hotel discounts, not a guaranteed free night`,
      reasons: [
        hub.note ??
          `${airline.name} does not provide a blanket free room for standard economy passengers at ${hub.label}.`,
        'You may see partner hotel discount coupons inside the Hainan Airlines app, but budget for a paid airport hotel if you need a confirmed bed overnight.',
        'Compare PEK’s airside T3E hourly lounge and 5-minute shuttle hotels (Hilton / Cordis) before you fly.',
      ],
      quickFacts,
      primaryAction: paidBackup,
      secondaryAction: { href: airline.guideUrl, label: airline.guideLabel },
      disclaimers: DEFAULT_DISCLAIMERS,
    };
  }

  // 6. Duration range check (respecting hub overrides for Hainan HAK/CKG)
  const effectiveMin = hub.minHoursOverride ?? airline.minHours;
  const effectiveMax = hub.maxHoursOverride ?? airline.maxHoursIntl;

  if (band.maxHours <= effectiveMin) {
    // Special Hainan HAK ≤4h dining voucher note
    if (airline.id === 'hainan-airlines' && hub.code === 'HAK' && band.id === 'under-4') {
      return {
        status: 'needs-review',
        headline: 'Too short for a free hotel at Haikou (HAK), but you may get a RMB 60 dining voucher',
        reasons: [
          'Hainan Airlines’ free hotel at Haikou Meilan (HAK) starts for layovers over 4 hours (up to 72 hours).',
          'For connections of 4 hours or less on direct app-purchased tickets, Haikou’s transit program instead offers a RMB 60 dining voucher.',
          'With under 4 hours between flights, stay airside and head straight to your departure gate.',
        ],
        quickFacts,
        primaryAction: { href: airline.guideUrl, label: airline.guideLabel },
        secondaryAction: { href: '/guides/can-you-leave-the-airport-during-a-china-layover/', label: 'Minimum layover timing guide' },
        disclaimers: DEFAULT_DISCLAIMERS,
      };
    }

    return {
      status: 'not-eligible',
      headline: `Your layover is too short for ${airline.name}’s free transit hotel (${band.label})`,
      reasons: [
        `${airline.name} requires a minimum connection of ${effectiveMin} hours at ${hub.label} (and clearing immigration plus shuttling to a landside hotel takes 2–3 hours round-trip).`,
        'Below the minimum threshold, staying airside in a lounge or hourly rest room is far safer than risking a missed flight.',
      ],
      quickFacts,
      primaryAction: paidBackup,
      secondaryAction: { href: '/guides/can-you-leave-the-airport-during-a-china-layover/', label: 'Should you leave the airport?' },
      disclaimers: DEFAULT_DISCLAIMERS,
    };
  }

  if (band.minHours >= effectiveMax) {
    return {
      status: 'not-eligible',
      headline: `Your layover exceeds ${airline.name}’s ${effectiveMax}-hour limit at ${hub.label}`,
      reasons: [
        `${airline.name} caps free transit hotel eligibility at ${effectiveMax} hours for ${hub.label} (${airline.windowSummary}).`,
        'Because your connection is longer than the carrier’s transit window, plan to book your own airport or downtown hotel (and verify your 240-hour visa-free transit limit if staying multiple days).',
      ],
      quickFacts,
      primaryAction: paidBackup,
      secondaryAction: { href: airline.guideUrl, label: airline.guideLabel },
      disclaimers: DEFAULT_DISCLAIMERS,
    };
  }

  // 7. Cross-day overnight hard rule (XiamenAir)
  if (airline.requiresCrossDayOvernight && !input.isOvernight) {
    return {
      status: 'not-eligible',
      headline: `${airline.name} requires an overnight cross-day connection`,
      reasons: [
        airline.sameDayNote,
        'Same-day daytime layovers do not qualify for a complimentary hotel room on XiamenAir, although you can check whether your ticket qualifies for XiamenAir’s complimentary transit lounge instead.',
        'If you need a bed for daytime rest, book an hourly airport room or nearby hotel yourself.',
      ],
      quickFacts,
      primaryAction: { href: airline.guideUrl, label: airline.guideLabel },
      secondaryAction: paidBackup,
      disclaimers: DEFAULT_DISCLAIMERS,
    };
  }

  // 8. Strict advance booking hard check (Air China / China Eastern)
  if (
    !input.advanceBooked &&
    (airline.id === 'air-china' || airline.id === 'china-eastern')
  ) {
    return {
      status: 'not-eligible',
      headline: `${airline.name} does not accept last-minute airport walk-ups`,
      reasons: [
        airline.id === 'air-china'
          ? 'Air China strictly enforces a 24-hour advance booking deadline before inbound arrival (50 hours for Deluxe) and refuses walk-up requests at the airport counter.'
          : 'China Eastern requires advance online/Chinese-app verification (reported cutoff 12 hours before your first flight departure) and does not hand out walk-up rooms at the desk.',
        'If you are already inside the cutoff window, call the airline hotline to confirm, and reserve a refundable paid airport hotel as your guaranteed backup.',
      ],
      quickFacts,
      primaryAction: paidBackup,
      secondaryAction: { href: airline.guideUrl, label: airline.guideLabel },
      disclaimers: DEFAULT_DISCLAIMERS,
    };
  }

  // 9. Collect soft caveats -> 'needs-review' vs clean 'eligible'
  const caveats: string[] = [];

  if (hub.tier === 'limited' && hub.note) {
    caveats.push(hub.note);
  }

  if (!input.isOvernight) {
    caveats.push(`Same-day arrival check: ${airline.sameDayNote}`);
  }

  if (!input.advanceBooked && airline.strictAdvanceBooking) {
    caveats.push(
      `Tight booking window: ${airline.name} requires advance reservation (${airline.advanceCutoffLabel}). Contact the airline immediately and hold a backup room.`,
    );
  }

  if (input.isDiscountOrAwardOrOta) {
    if (airline.directPurchaseRequired) {
      caveats.push(
        `Direct-purchase catch: ${airline.excludedClassesNote}`,
      );
    } else if (airline.awardTicketsEligible) {
      caveats.push(
        `Good news on ${airline.name}: ${airline.excludedClassesNote}`,
      );
    } else {
      caveats.push(
        `Fare class risk: ${airline.excludedClassesNote}`,
      );
    }
  }

  if (airline.id === 'china-southern' && band.minHours >= 30) {
    caveats.push(
      'Long connection note: China Southern covers international↔international connections up to 240 hours, but the free room covers the first night only (and certain domestic legs like Intl → CAN → Beijing are excluded).',
    );
  }

  if (airline.id === 'sichuan-airlines' && band.minHours >= 48) {
    caveats.push(
      'Multi-day window note: Sichuan Airlines’ 6–240h window applies when at least one leg is international (domestic connections cap at 48h) and covers 1 free night only.',
    );
  }

  if (caveats.length > 0) {
    return {
      status: 'needs-review',
      headline: `Potentially eligible on ${airline.name} at ${hub.label}, but verify these catches first`,
      reasons: [
        ...caveats,
        `How to verify right now: ${airline.bookingChannel}.`,
        `What is included if approved: ${airline.roomPolicy}.`,
      ],
      quickFacts,
      primaryAction: { href: airline.guideUrl, label: airline.guideLabel },
      secondaryAction: paidBackup,
      disclaimers: DEFAULT_DISCLAIMERS,
    };
  }

  // Clean eligible result
  const positiveReasons: string[] = [
    `Your ${band.label.toLowerCase()} single-ticket connection at ${hub.label} fits ${airline.name}’s published rule (${airline.windowSummary}).`,
    `Next step: book via ${airline.bookingChannel}.`,
    `What you get: ${airline.roomPolicy}.`,
  ];

  if (hub.note) {
    positiveReasons.push(hub.note);
  }

  return {
    status: 'eligible',
    headline: `Likely eligible for ${airline.name}’s free transit hotel at ${hub.label}`,
    reasons: positiveReasons,
    quickFacts,
    primaryAction: { href: airline.guideUrl, label: airline.guideLabel },
    secondaryAction: paidBackup,
    disclaimers: DEFAULT_DISCLAIMERS,
  };
}
