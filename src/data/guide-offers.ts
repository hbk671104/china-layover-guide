import { NON_MONETIZED_GUIDE_SLUGS, type AffiliateProgramId } from '../lib/affiliates';

export type OfferBadgeTone = 'neutral' | 'ok' | 'warn';

export interface GuideOfferItem {
  name: string;
  badge: string;
  badgeTone?: OfferBadgeTone;
  summary: string;
  ctaLabel: string;
  program: AffiliateProgramId;
  targetUrl: string;
  subId: string;
  primary?: boolean;
}

export interface GuideOfferFallback {
  label: string;
  program: AffiliateProgramId;
  targetUrl: string;
  subId: string;
}

export interface GuideSidebarCta {
  heading: string;
  body: string;
  ctaLabel: string;
  mode: 'jump' | 'direct';
  program?: AffiliateProgramId;
  targetUrl?: string;
  subId?: string;
}

export interface GuideOfferConfig {
  eyebrow: string;
  tocLabel: string;
  heading: string;
  intro: string;
  disclosure: string;
  items: readonly GuideOfferItem[];
  fallback?: GuideOfferFallback;
  sidebar?: GuideSidebarCta;
}

const DEFAULT_HOTEL_DISCLOSURE =
  'Booking links below are partner links that may earn a small commission at no extra cost to you. That never changes our airside vs. landside advice.';

const DEFAULT_TOUR_DISCLOSURE =
  'Transfer and tour links below are partner links that may earn a small commission at no extra cost to you. Always verify pickup terminal and layover buffer before booking.';

const DEFAULT_ESIM_DISCLOSURE =
  'This is a partner link that may earn a small commission at no extra cost to you. Complete checkout in your web browser so the referral is tracked.';

export const GUIDE_OFFERS: Record<string, GuideOfferConfig> = {
  'shanghai-pudong-airport-layover-hotels': {
    eyebrow: 'Bookable PVG options',
    tocLabel: 'Booking options',
    heading: 'Check live rates for PVG layover hotels',
    intro:
      'Every full-service hotel below sits landside, so confirm your 240-hour visa-free transit or visa eligibility before booking. For airside sleep pods without clearing immigration, walk up inside T1 Gate 24 or T2 Gate 67.',
    disclosure: DEFAULT_HOTEL_DISCLOSURE,
    items: [
      {
        name: 'Aerotel Shanghai (Terminal 2)',
        badge: 'Landside · Inside T2',
        badgeTone: 'warn',
        summary:
          'Modern transit rooms behind T2 Check-in Counter G with flexible hourly blocks and overnight stays. Best fit for daytime arrivals or clean showers without a shuttle.',
        ctaLabel: 'Check rates on Klook',
        program: 'klook',
        targetUrl:
          'https://www.klook.com/en-US/hotels/detail/1965052-aerotel-shanghai-pudong-airport-hotel/',
        subId: 'pvg_hotels_card_aerotel',
        primary: true,
      },
      {
        name: 'Da Zhong Airport Hotel',
        badge: 'Landside · Between T1 & T2',
        badgeTone: 'warn',
        summary:
          'Five-minute indoor walk from both terminals directly above the Maglev and Metro Line 2 station. Default pick for pre-08:00 flights or midnight landings.',
        ctaLabel: 'Check rates on Klook',
        program: 'klook',
        targetUrl: 'https://www.klook.com/en-US/hotels/detail/621320-da-zhong-airport-hotel/',
        subId: 'pvg_hotels_card_dazhong',
      },
      {
        name: 'Ramada Plaza Shanghai Pudong Airport',
        badge: 'Landside · Airport shuttle',
        badgeTone: 'neutral',
        summary:
          'Quieter 4-star rooms on the airport perimeter with larger floor space than terminal hotels. Confirm late-night shuttle intervals if landing after 23:00.',
        ctaLabel: 'Check rates on Klook',
        program: 'klook',
        targetUrl:
          'https://www.klook.com/en-US/hotels/detail/618960-ramada-plaza-shanghai-pudong-airport/',
        subId: 'pvg_hotels_card_ramada',
      },
      {
        name: 'Holiday Inn Express Shanghai Pudong Airport',
        badge: 'Landside · Airport shuttle',
        badgeTone: 'neutral',
        summary:
          'Predictable IHG standard near PVG, often priced below Da Zhong on peak nights when you have time for a short shuttle transfer.',
        ctaLabel: 'Check rates on Klook',
        program: 'klook',
        targetUrl:
          'https://www.klook.com/en-US/hotels/detail/1236850-holiday-inn-express-shanghai-pudong-airport-by-ihg/',
        subId: 'pvg_hotels_card_hie_pvg',
      },
    ],
    fallback: {
      label: 'Staying 14+ hours? Browse Shanghai & Puxi hotels on Klook',
      program: 'klook',
      targetUrl: 'https://www.klook.com/en-US/destination/c59-shanghai/3-hotel/',
      subId: 'pvg_hotels_fallback_shanghai',
    },
    sidebar: {
      heading: 'Compare PVG airport hotels',
      body: 'Jump to live booking links for Aerotel T2, Da Zhong, Ramada Plaza, and Holiday Inn Express.',
      ctaLabel: 'See booking options',
      mode: 'jump',
    },
  },

  'beijing-airport-layover-hotels': {
    eyebrow: 'Bookable PEK & PKX options',
    tocLabel: 'Booking options',
    heading: 'Check live rates for Beijing airport hotels',
    intro:
      'Double-check whether your onward flight departs from Capital (PEK) or Daxing (PKX) before reserving: the two airports sit 80 km apart. All three properties below are landside and require clearing immigration.',
    disclosure: DEFAULT_HOTEL_DISCLOSURE,
    items: [
      {
        name: 'Hilton Beijing Capital Airport (PEK)',
        badge: 'PEK · ~5 min 24h shuttle',
        badgeTone: 'warn',
        summary:
          'Full-service overnight beside Terminal 3 with complimentary 24-hour shuttles to T2 and T3, indoor pool, and reliable late-night check-in.',
        ctaLabel: 'Check rates on Klook',
        program: 'klook',
        targetUrl:
          'https://www.klook.com/en-US/hotels/detail/89588-hilton-beijing-capital-airport/',
        subId: 'bjs_hotels_card_hilton_pek',
        primary: true,
      },
      {
        name: 'Cordis, Beijing Capital Airport (PEK)',
        badge: 'PEK · ~5 min 24h shuttle',
        badgeTone: 'warn',
        summary:
          'Quiet, well-soundproofed 5-star alternative right next to Terminal 3 with a 24-hour free shuttle and smooth early-morning departure access.',
        ctaLabel: 'Check rates on Klook',
        program: 'klook',
        targetUrl:
          'https://www.klook.com/en-US/hotels/detail/272620-cordis-beijing-capital-airport-by-langham-hospitality-group/',
        subId: 'bjs_hotels_card_cordis_pek',
      },
      {
        name: 'Aerotel Beijing (Daxing / PKX)',
        badge: 'PKX · Landside inside terminal',
        badgeTone: 'warn',
        summary:
          'Located inside the Northeast Pier of Daxing Airport with zero shuttle wait and flexible hourly or overnight stays. International transit passengers must clear immigration first.',
        ctaLabel: 'Check rates on Klook',
        program: 'klook',
        targetUrl: 'https://www.klook.com/en-US/hotels/detail/620553-aerotel-beijing/',
        subId: 'bjs_hotels_card_aerotel_pkx',
      },
    ],
    fallback: {
      label: 'Have 18+ hours? Browse downtown Beijing hotels on Klook',
      program: 'klook',
      targetUrl: 'https://www.klook.com/en-US/destination/c57-beijing/3-hotel/',
      subId: 'bjs_hotels_fallback_beijing',
    },
    sidebar: {
      heading: 'Compare PEK & PKX hotels',
      body: 'Jump to live booking links for Hilton PEK, Cordis PEK, and Aerotel Daxing.',
      ctaLabel: 'See booking options',
      mode: 'jump',
    },
  },

  'guangzhou-baiyun-airport-layover-hotels': {
    eyebrow: 'Bookable CAN options',
    tocLabel: 'Booking options',
    heading: 'Check live rates for Guangzhou Baiyun hotels',
    intro:
      'If you fly China Southern, verify free transit-hotel eligibility first. For airside stays inside T2 without clearing immigration, check Aerotel Guangzhou directly on its official site linked above (Klook currently shows no standard overnight inventory for Aerotel CAN).',
    disclosure: DEFAULT_HOTEL_DISCLOSURE,
    items: [
      {
        name: 'Pullman Guangzhou Baiyun Airport',
        badge: 'CAN · ~3 min shuttle to T2',
        badgeTone: 'warn',
        summary:
          'Flagship landside airport hotel right on the Baiyun campus with soundproofed rooms, complimentary scheduled shuttles to Terminal 2 Gate 46, and day-use options.',
        ctaLabel: 'Check rates on Klook',
        program: 'klook',
        targetUrl:
          'https://www.klook.com/en-US/hotels/detail/618972-pullman-guangzhou-baiyun-airport/',
        subId: 'can_hotels_card_pullman',
        primary: true,
      },
    ],
    fallback: {
      label: 'Have 14+ hours? Browse Guangzhou & Tianhe hotels on Klook',
      program: 'klook',
      targetUrl: 'https://www.klook.com/en-US/destination/c12146-guangzhou/3-hotel/',
      subId: 'can_hotels_fallback_guangzhou',
    },
    sidebar: {
      heading: 'Book near Baiyun Airport',
      body: 'Jump to live rates for Pullman Baiyun Airport and central Guangzhou stays.',
      ctaLabel: 'See booking options',
      mode: 'jump',
    },
  },

  'great-wall-from-beijing-layover': {
    eyebrow: 'Pre-book private transport',
    tocLabel: 'Booking options',
    heading: 'Private Mutianyu Great Wall transfers for layovers',
    intro:
      'Only pre-book if your layover is at least 10 hours from PEK (12 to 14 hours from PKX) with a morning landing. A dedicated driver who waits at Mutianyu solves both luggage storage and the return ride.',
    disclosure: DEFAULT_TOUR_DISCLOSURE,
    items: [
      {
        name: 'Beijing Private Layover Tour to Mutianyu (PEK or PKX pickup)',
        badge: 'Airport pickup · PEK & PKX',
        badgeTone: 'ok',
        summary:
          'Built specifically for transit schedules, with direct arrivals-hall pickup and drop-off at either Capital (PEK) or Daxing (PKX) airport plus flexible layover timing.',
        ctaLabel: 'View packages on Klook',
        program: 'klook',
        targetUrl:
          'https://www.klook.com/en-US/activity/115845-beijing-private-layover-tour-with-choice-of-duration/',
        subId: 'great_wall_card_layover_tour',
        primary: true,
      },
      {
        name: 'Mutianyu Great Wall Private Chartered Car (from Beijing hotel)',
        badge: 'Overnight layover · Hotel pickup',
        badgeTone: 'neutral',
        summary:
          'Highly reviewed full-day private car charter if you are sleeping at a Beijing hotel first and heading out to Mutianyu early the next morning.',
        ctaLabel: 'View car charter on Klook',
        program: 'klook',
        targetUrl:
          'https://www.klook.com/en-US/activity/149537-beijing-badaling-great-wall-private-one-day-charter-tour/',
        subId: 'great_wall_card_charter_car',
      },
    ],
    fallback: {
      label: 'Browse all Mutianyu Great Wall transfers and tickets on Klook',
      program: 'klook',
      targetUrl:
        'https://www.klook.com/en-US/destination/p50209124-mutianyu-great-wall/1-things-to-do/',
      subId: 'great_wall_fallback_mutianyu',
    },
    sidebar: {
      heading: 'Need a waiting driver?',
      body: 'Compare PEK/PKX airport layover transfers and private cars to Mutianyu.',
      ctaLabel: 'See transfer options',
      mode: 'jump',
    },
  },

  'best-esim-for-china': {
    eyebrow: 'Ready before departure',
    tocLabel: 'Booking options',
    heading: 'Check current Airalo China eSIM plans',
    intro:
      'Install and test your eSIM on home Wi-Fi before flying so Google Maps, WhatsApp, and Gmail work the moment you land. For most 1 to 3 day China layovers, a 3 GB or 5 GB plan is plenty.',
    disclosure: DEFAULT_ESIM_DISCLOSURE,
    items: [
      {
        name: 'Airalo China eSIM (China Unicom)',
        badge: 'Routes outside firewall · From US$4',
        badgeTone: 'ok',
        summary:
          'Fixed-data and unlimited plans on China Unicom that route traffic outside mainland China with no separate VPN setup required.',
        ctaLabel: 'Check Airalo China plans',
        program: 'airalo',
        targetUrl: 'https://www.airalo.com/china-esim',
        subId: 'best_esim_card_airalo',
        primary: true,
      },
    ],
    sidebar: {
      heading: 'Landing soon?',
      body: 'Check current Airalo China eSIM plans (from US$4) and install on home Wi-Fi before you fly.',
      ctaLabel: 'View Airalo plans',
      mode: 'direct',
      program: 'airalo',
      targetUrl: 'https://www.airalo.com/china-esim',
      subId: 'best_esim_sidebar_airalo',
    },
  },

  'esim-setup-before-you-land': {
    eyebrow: 'Pre-flight checklist',
    tocLabel: 'Booking options',
    heading: 'Pick a China travel eSIM before you fly',
    intro:
      'If you have not bought a plan yet, Airalo offers 1 GB to unlimited China plans on China Unicom that route outside the mainland firewall. Buy and install the QR code on home Wi-Fi before boarding.',
    disclosure: DEFAULT_ESIM_DISCLOSURE,
    items: [
      {
        name: 'Airalo China eSIM',
        badge: '3-5 GB ideal for layovers',
        badgeTone: 'ok',
        summary:
          'Straightforward pre-departure QR install on China Unicom; keeps Google Maps, WhatsApp, and Gmail working on arrival without airport Wi-Fi.',
        ctaLabel: 'Check Airalo China plans',
        program: 'airalo',
        targetUrl: 'https://www.airalo.com/china-esim',
        subId: 'esim_setup_card_airalo',
        primary: true,
      },
    ],
    sidebar: {
      heading: 'Need a China eSIM?',
      body: 'Install Airalo on home Wi-Fi before departure so maps and messaging work immediately on landing.',
      ctaLabel: 'View Airalo plans',
      mode: 'direct',
      program: 'airalo',
      targetUrl: 'https://www.airalo.com/china-esim',
      subId: 'esim_setup_sidebar_airalo',
    },
  },
};

export function getGuideOffers(slug: string): GuideOfferConfig | undefined {
  if (NON_MONETIZED_GUIDE_SLUGS.has(slug)) {
    return undefined;
  }
  return GUIDE_OFFERS[slug];
}
