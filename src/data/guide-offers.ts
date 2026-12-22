import { NON_MONETIZED_GUIDE_SLUGS, type AffiliateProgramId } from '../lib/affiliates';

export type OfferBadgeTone = 'neutral' | 'ok' | 'warn';

export interface GuideOfferSecondaryCta {
  label: string;
  program: AffiliateProgramId;
  targetUrl: string;
  subId: string;
  toolId?: string;
}

export interface GuideOfferItem {
  name: string;
  badge: string;
  badgeTone?: OfferBadgeTone;
  summary: string;
  ctaLabel: string;
  program: AffiliateProgramId;
  targetUrl: string;
  subId: string;
  toolId?: string;
  primary?: boolean;
  secondaryCta?: GuideOfferSecondaryCta;
}

export interface GuideOfferFallback {
  label: string;
  program: AffiliateProgramId;
  targetUrl: string;
  subId: string;
  toolId?: string;
}

export interface GuideSidebarCta {
  heading: string;
  body: string;
  ctaLabel: string;
  mode: 'jump' | 'direct';
  program?: AffiliateProgramId;
  targetUrl?: string;
  subId?: string;
  toolId?: string;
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

const AIRLINE_FALLBACK_DISCLOSURE =
  'Only use these if your ticket does not qualify for the free airline hotel above. Links below are partner links that help keep this guide free at no extra cost to you.';

const DEFAULT_TOUR_DISCLOSURE =
  'Transfer and tour links below are partner links that may earn a small commission at no extra cost to you. Always verify pickup terminal and layover buffer before booking.';

const DEFAULT_ESIM_DISCLOSURE =
  'This is a partner link that may earn a small commission at no extra cost to you. Complete checkout in your web browser so the referral is tracked.';

const DEFAULT_RAIL_DISCLOSURE =
  'This is a partner link that may earn a small commission at no extra cost to you. Official 12306 remains the lowest-fee direct option if you complete passport verification before flying.';

export const GUIDE_OFFERS: Record<string, GuideOfferConfig> = {
  /* ---- Wave 2 Priority 1: Airport Layover Hotel Guides (Trip.com primary + Klook compare) ---- */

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
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/shanghai-hotel-detail-130032619/aerotel-shanghai/',
        subId: 'pvg_hotels_card_aerotel_trip',
        toolId: 'D22508446',
        primary: true,
      },
      {
        name: 'Da Zhong Airport Hotel',
        badge: 'Landside · Between T1 & T2',
        badgeTone: 'warn',
        summary:
          'Five-minute indoor walk from both terminals directly above the Maglev and Metro Line 2 station. Default pick for pre-08:00 flights or midnight landings.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/shanghai-hotel-detail-432298/da-zhong-airport-hotel/',
        subId: 'pvg_hotels_card_dazhong_trip',
        toolId: 'D22508453',
        secondaryCta: {
          label: 'or compare on Klook',
          program: 'klook',
          targetUrl:
            'https://www.klook.com/en-US/hotels/detail/575404-da-zhong-pudong-airport-hotel-shanghai/',
          subId: 'pvg_hotels_card_dazhong',
        },
      },
      {
        name: 'Holiday Inn Express Shanghai Pudong Airport',
        badge: 'Landside · Airport shuttle',
        badgeTone: 'neutral',
        summary:
          'Predictable IHG standard near PVG, often priced below Da Zhong on peak nights when you have time for a short shuttle transfer.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/shanghai-hotel-detail-107901525/holiday-inn-express-shanghai-pudong-airport-by-ihg/',
        subId: 'pvg_hotels_card_hie_trip',
        toolId: 'D22508467',
        secondaryCta: {
          label: 'or compare on Klook',
          program: 'klook',
          targetUrl:
            'https://www.klook.com/en-US/hotels/detail/1236850-holiday-inn-express-shanghai-pudong-airport-by-ihg/',
          subId: 'pvg_hotels_card_hie_pvg',
        },
      },
    ],
    fallback: {
      label: 'Compare all hotels near Shanghai Pudong Airport (PVG) on Trip.com',
      program: 'tripcom',
      targetUrl:
        'https://www.trip.com/hotels/shanghai-pudong-international-airport/hotels-c2a1274799/',
      subId: 'pvg_hotels_fallback_trip',
      toolId: 'D22508474',
    },
    sidebar: {
      heading: 'Compare PVG airport hotels',
      body: 'Jump to live booking links for Aerotel T2, Da Zhong (between T1 & T2), Holiday Inn Express, and nearby PVG stays.',
      ctaLabel: 'See booking options',
      mode: 'jump',
    },
  },

  'beijing-airport-layover-hotels': {
    eyebrow: 'Bookable PEK & PKX options',
    tocLabel: 'Booking options',
    heading: 'Check live rates for Beijing airport hotels',
    intro:
      'Double-check whether your onward flight departs from Capital (PEK) or Daxing (PKX) before reserving: the two airports sit 80 km apart. All four properties below are landside and require clearing immigration.',
    disclosure: DEFAULT_HOTEL_DISCLOSURE,
    items: [
      {
        name: 'Hilton Beijing Capital Airport (PEK)',
        badge: 'PEK · ~5 min 24h shuttle',
        badgeTone: 'warn',
        summary:
          'Full-service overnight beside Terminal 3 with complimentary 24-hour shuttles to T2 and T3, indoor pool, and reliable late-night check-in.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/beijing-hotel-detail-369708/hilton-beijing-capital-airport/',
        subId: 'bjs_hotels_card_hilton_trip',
        toolId: 'D22508390',
        primary: true,
        secondaryCta: {
          label: 'or compare on Klook',
          program: 'klook',
          targetUrl:
            'https://www.klook.com/en-US/hotels/detail/89588-hilton-beijing-capital-airport/',
          subId: 'bjs_hotels_card_hilton_pek',
        },
      },
      {
        name: 'Cordis, Beijing Capital Airport (PEK)',
        badge: 'PEK · ~5 min 24h shuttle',
        badgeTone: 'warn',
        summary:
          'Quiet, well-soundproofed 5-star alternative right next to Terminal 3 with a 24-hour free shuttle and smooth early-morning departure access.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/beijing-hotel-detail-375093/cordis-beijing-capital-airport/',
        subId: 'bjs_hotels_card_cordis_trip',
        toolId: 'D22508488',
        secondaryCta: {
          label: 'or compare on Klook',
          program: 'klook',
          targetUrl:
            'https://www.klook.com/en-US/hotels/detail/272620-cordis-beijing-capital-airport-by-langham-hospitality-group/',
          subId: 'bjs_hotels_card_cordis_pek',
        },
      },
      {
        name: 'Aerotel Beijing (Daxing / PKX)',
        badge: 'PKX · Landside inside terminal',
        badgeTone: 'warn',
        summary:
          'Located inside the Northeast Pier of Daxing Airport with zero shuttle wait and flexible hourly or overnight stays. International transit passengers must clear immigration first.',
        ctaLabel: 'Check on Klook',
        program: 'klook',
        targetUrl: 'https://www.klook.com/en-US/hotels/detail/620553-aerotel-beijing/',
        subId: 'bjs_hotels_card_aerotel_pkx',
      },
      {
        name: 'MeiChen Hotel (Daxing / PKX)',
        badge: 'PKX · Landside in terminal',
        badgeTone: 'neutral',
        summary:
          'Full-night stay directly connected to Beijing Daxing Airport terminal for travelers who want a standard hotel room on Trip.com without a shuttle.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/beijing-hotel-detail-48564523/meichen-hotel/',
        subId: 'bjs_hotels_card_meichen_trip',
        toolId: 'D22508516',
      },
    ],
    fallback: {
      label: 'Compare all hotels near Beijing Capital Airport (PEK) on Trip.com',
      program: 'tripcom',
      targetUrl: 'https://www.trip.com/hotels/beijing-hotels-list-1/zone44/',
      subId: 'bjs_hotels_fallback_pek_trip',
      toolId: 'D22508523',
    },
    sidebar: {
      heading: 'Compare PEK & PKX hotels',
      body: 'Jump to live booking links for Hilton PEK, Cordis PEK, Aerotel Daxing, and MeiChen PKX.',
      ctaLabel: 'See booking options',
      mode: 'jump',
    },
  },

  'guangzhou-baiyun-airport-layover-hotels': {
    eyebrow: 'Bookable CAN options',
    tocLabel: 'Booking options',
    heading: 'Check live rates for Guangzhou Baiyun hotels',
    intro:
      'If you fly China Southern, verify free transit-hotel eligibility first. For airside stays inside T2 without clearing immigration, check Aerotel Guangzhou directly on its official site linked above (neither Trip.com nor Klook currently carries live Aerotel CAN inventory).',
    disclosure: DEFAULT_HOTEL_DISCLOSURE,
    items: [
      {
        name: 'Pullman Guangzhou Baiyun Airport',
        badge: 'CAN · ~3 min shuttle to T2',
        badgeTone: 'warn',
        summary:
          'Flagship landside airport hotel right on the Baiyun campus with soundproofed rooms, complimentary scheduled shuttles to Terminal 2 Gate 46, and day-use options.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/guangzhou-hotel-detail-419887/pullman-guangzhou-baiyun-airport/',
        subId: 'can_hotels_card_pullman_trip',
        toolId: 'D22508544',
        primary: true,
        secondaryCta: {
          label: 'or compare on Klook',
          program: 'klook',
          targetUrl:
            'https://www.klook.com/en-US/hotels/detail/618972-pullman-guangzhou-baiyun-airport/',
          subId: 'can_hotels_card_pullman',
        },
      },
      {
        name: 'Hotels near Guangzhou Baiyun Airport (CAN)',
        badge: 'CAN · Campus & Metro Line 3',
        badgeTone: 'neutral',
        summary:
          'Compare all landside airport-campus stays and Metro Line 3 stops (Airport South / Gaozeng) with foreign-guest check-in filters.',
        ctaLabel: 'Browse CAN area on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/guangzhou-baiyun-international-airport/hotels-c32a1190592/',
        subId: 'can_hotels_card_area_trip',
        toolId: 'D22508551',
      },
    ],
    fallback: {
      label: 'Have 14+ hours? Browse central Guangzhou & Tianhe hotels on Trip.com',
      program: 'tripcom',
      targetUrl: 'https://www.trip.com/hotels/guangzhou-hotels-list-32/',
      subId: 'can_hotels_fallback_gz_trip',
      toolId: 'D22508558',
    },
    sidebar: {
      heading: 'Book near Baiyun Airport',
      body: 'Jump to live rates for Pullman Baiyun Airport, CAN terminal stays, and central Guangzhou hotels.',
      ctaLabel: 'See booking options',
      mode: 'jump',
    },
  },

  /* ---- Wave 2 Priority 2: Airline Free Transit Hotel Fallback Cards (no sidebar, fallback-only) ---- */

  'china-southern-free-transit-hotel': {
    eyebrow: 'If your ticket does not qualify',
    tocLabel: 'Backup hotel options',
    heading: 'Backup airport hotels near Guangzhou Baiyun (CAN)',
    intro:
      'Excluded codeshare, separate tickets, or prefer a private terminal hotel instead of a shared shuttle? Check live landside rates near CAN below (clear immigration first; for airside rooms inside T2, verify Aerotel Guangzhou directly on its official site).',
    disclosure: AIRLINE_FALLBACK_DISCLOSURE,
    items: [
      {
        name: 'Pullman Guangzhou Baiyun Airport',
        badge: 'CAN · ~3 min shuttle to T2',
        badgeTone: 'warn',
        summary:
          'Closest upscale landside hotel right on the Baiyun campus with scheduled 3-minute shuttles to Terminal 2 Gate 46.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/guangzhou-hotel-detail-419887/pullman-guangzhou-baiyun-airport/',
        subId: 'cz_free_card_pullman_trip',
        toolId: 'D22508565',
        primary: true,
      },
      {
        name: 'All hotels near Guangzhou Baiyun Airport (CAN)',
        badge: 'CAN · Compare nearby stays',
        badgeTone: 'neutral',
        summary:
          'Filter by distance to Baiyun terminals and Metro Line 3 if Pullman is full or you want a mid-range private room.',
        ctaLabel: 'Browse CAN hotels on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/guangzhou-baiyun-international-airport/hotels-c32a1190592/',
        subId: 'cz_free_card_can_trip',
        toolId: 'D22508572',
      },
    ],
    fallback: {
      label: 'Connecting at Beijing Daxing (PKX) instead? Browse PKX airport hotels on Trip.com',
      program: 'tripcom',
      targetUrl: 'https://www.trip.com/hotels/beijing-hotels-list-1/zone889/',
      subId: 'cz_free_fallback_pkx_trip',
      toolId: 'D22508579',
    },
  },

  'china-eastern-free-transit-hotel': {
    eyebrow: 'If your ticket does not qualify',
    tocLabel: 'Backup hotel options',
    heading: 'Backup airport hotels at Shanghai Pudong (PVG)',
    intro:
      'Promotional economy fares and OTA-split tickets frequently fail China Eastern’s 781 ticket verification. Both walkable terminal hotels below sit landside (clear immigration first) with zero shuttle wait.',
    disclosure: AIRLINE_FALLBACK_DISCLOSURE,
    items: [
      {
        name: 'Aerotel Shanghai (Terminal 2)',
        badge: 'Landside · Inside T2',
        badgeTone: 'warn',
        summary:
          'Modern transit rooms inside Terminal 2 behind Check-in Counter G (10-minute indoor walkway from T1), ideal for daytime hourly blocks or overnight stays.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/shanghai-hotel-detail-130032619/aerotel-shanghai/',
        subId: 'mu_free_card_aerotel_trip',
        toolId: 'D22508593',
        primary: true,
      },
      {
        name: 'Da Zhong Airport Hotel',
        badge: 'Landside · Between T1 & T2',
        badgeTone: 'warn',
        summary:
          'Five-minute indoor walk directly between China Eastern’s Terminal 1 and Terminal 2 above the Maglev and Metro Line 2 hub.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/shanghai-hotel-detail-432298/da-zhong-airport-hotel/',
        subId: 'mu_free_card_dazhong_trip',
        toolId: 'D22508600',
      },
    ],
    fallback: {
      label: 'Compare all hotels near Shanghai Pudong Airport (PVG) on Trip.com',
      program: 'tripcom',
      targetUrl:
        'https://www.trip.com/hotels/shanghai-pudong-international-airport/hotels-c2a1274799/',
      subId: 'mu_free_fallback_pvg_trip',
      toolId: 'D22508614',
    },
  },

  'air-china-free-transit-hotel': {
    eyebrow: 'If your ticket does not qualify',
    tocLabel: 'Backup hotel options',
    heading: 'Backup airport hotels at Beijing Capital (PEK) & Daxing (PKX)',
    intro:
      'Booking classes O, I, X, N, award tickets, and requests inside 24 hours are excluded from Air China’s free hotel scheme. Confirm your airport code (PEK vs. PKX) and clear immigration before checking in below.',
    disclosure: AIRLINE_FALLBACK_DISCLOSURE,
    items: [
      {
        name: 'Hilton Beijing Capital Airport (PEK)',
        badge: 'PEK · ~5 min 24h shuttle',
        badgeTone: 'warn',
        summary:
          'Full-service overnight beside Air China’s Terminal 3 hub with complimentary 24-hour airport shuttles to T2 and T3.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/beijing-hotel-detail-369708/hilton-beijing-capital-airport/',
        subId: 'ca_free_card_hilton_trip',
        toolId: 'D22508635',
        primary: true,
      },
      {
        name: 'Cordis, Beijing Capital Airport (PEK)',
        badge: 'PEK · ~5 min 24h shuttle',
        badgeTone: 'warn',
        summary:
          'Quiet 5-star alternative beside Terminal 3 with soundproofed rooms and 24-hour free shuttle transfers.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/beijing-hotel-detail-375093/cordis-beijing-capital-airport/',
        subId: 'ca_free_card_cordis_trip',
        toolId: 'D22508684',
      },
      {
        name: 'Aerotel Beijing (Daxing / PKX)',
        badge: 'PKX · Landside inside terminal',
        badgeTone: 'warn',
        summary:
          'Walkable inside Daxing Airport’s Northeast Pier if your Air China connection uses PKX instead of PEK.',
        ctaLabel: 'Check on Klook',
        program: 'klook',
        targetUrl: 'https://www.klook.com/en-US/hotels/detail/620553-aerotel-beijing/',
        subId: 'ca_free_card_aerotel_pkx',
      },
    ],
    fallback: {
      label: 'Compare all hotels near Beijing Capital Airport (PEK) on Trip.com',
      program: 'tripcom',
      targetUrl: 'https://www.trip.com/hotels/beijing-hotels-list-1/zone44/',
      subId: 'ca_free_fallback_pek_trip',
      toolId: 'D22508726',
    },
  },

  'xiamenair-free-transit-hotel': {
    eyebrow: 'If your ticket does not qualify',
    tocLabel: 'Backup hotel options',
    heading: 'Backup airport hotels at Xiamen (XMN) & Beijing Daxing (PKX)',
    intro:
      'Separate tickets, same-day connections, excluded X/O/E fares, or Beijing Daxing (PKX) layovers fall outside XiamenAir’s free hotel policy. All stays below are landside (verify visa-free entry first).',
    disclosure: AIRLINE_FALLBACK_DISCLOSURE,
    items: [
      {
        name: 'Fliport Garden Hotel (Xiamen Gaoqi / XMN)',
        badge: 'XMN · Airport hub hotel',
        badgeTone: 'warn',
        summary:
          'Top-rated hotel right beside Xiamen Gaoqi Airport when you want a private room without twin-sharing or single-room upgrade uncertainty.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/xiamen-hotel-detail-483838/fliport-garden-hotel/',
        subId: 'mf_free_card_fliport_trip',
        toolId: 'D22508768',
        primary: true,
      },
      {
        name: 'Hotels near Xiamen Gaoqi Airport (XMN)',
        badge: 'XMN · 20-30 min to downtown',
        badgeTone: 'neutral',
        summary:
          'Browse all hotels around Gaoqi Airport terminals for short overnight transits or early morning departures.',
        ctaLabel: 'Browse XMN hotels on Trip.com',
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/xiamen-hotels-list-25/zone11905/',
        subId: 'mf_free_card_xmn_trip',
        toolId: 'D22508782',
      },
      {
        name: 'Aerotel Beijing (Daxing / PKX)',
        badge: 'PKX · Landside inside terminal',
        badgeTone: 'warn',
        summary:
          'Transiting PKX on XiamenAir? PKX is excluded from the southern-hub free hotel list; Aerotel sits directly inside the PKX terminal.',
        ctaLabel: 'Check on Klook',
        program: 'klook',
        targetUrl: 'https://www.klook.com/en-US/hotels/detail/620553-aerotel-beijing/',
        subId: 'mf_free_card_aerotel_pkx',
      },
    ],
    fallback: {
      label: 'Connecting at Beijing Daxing (PKX)? Browse all PKX airport hotels on Trip.com',
      program: 'tripcom',
      targetUrl: 'https://www.trip.com/hotels/beijing-hotels-list-1/zone889/',
      subId: 'mf_free_fallback_pkx_trip',
      toolId: 'D22508789',
    },
  },

  /* ---- Wave 3: TFU & SZX Airport Hotel Guides, 3U/HU/ZH Fallbacks, and High-Speed Rail ---- */

  'chengdu-tianfu-airport-layover-hotels': {
    eyebrow: 'Bookable TFU options',
    tocLabel: 'Booking options',
    heading: 'Check live rates for Chengdu Tianfu (TFU) airport hotels',
    intro:
      'Both walkable Joyhub hotels below sit landside inside the central airport core between Terminal 1, Terminal 2, and the GTC, so confirm your 240-hour visa-free transit or visa eligibility first. Double-check the address says Tianfu (TFU / Jianyang), not Shuangliu (CTU).',
    disclosure: DEFAULT_HOTEL_DISCLOSURE,
    items: [
      {
        name: 'Tianfu Joyhub Cheer Hotel',
        badge: 'Landside · Central core (T1/T2/GTC)',
        badgeTone: 'warn',
        summary:
          'Best-value walkable overnight right inside the TFU airport complex with 500+ soundproofed rooms and early breakfast buffet. Follow the pink hotel signs indoors from arrivals.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/jianyang-hotel-detail-80785742/joyhub-cheer-hotel/',
        subId: 'tfu_hotels_card_cheer_trip',
        toolId: 'D22508796',
        primary: true,
      },
      {
        name: 'Tianfu Joyhub Air Hotel',
        badge: 'Landside · Central core (T1/T2/GTC)',
        badgeTone: 'warn',
        summary:
          'Upscale sister property in the same indoor TFU complex with quieter rooms and zero shuttle wait, directly above Metro Line 18.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/jianyang-hotel-detail-81447587/joyhub-air-hotel/',
        subId: 'tfu_hotels_card_air_trip',
        toolId: 'D22508810',
      },
    ],
    fallback: {
      label: 'Compare all hotels near Chengdu Tianfu Airport (TFU) on Trip.com',
      program: 'tripcom',
      targetUrl:
        'https://www.trip.com/hotels/jianyang-tianfu-international-airport/hotels-c7744a13925589/',
      subId: 'tfu_hotels_fallback_trip',
      toolId: 'D22508824',
    },
    sidebar: {
      heading: 'Compare TFU airport hotels',
      body: 'Jump to verified Tianfu (TFU) booking links for Joyhub Cheer, Joyhub Air, and nearby stays.',
      ctaLabel: 'See booking options',
      mode: 'jump',
    },
  },

  'shenzhen-airport-layover-hotels': {
    eyebrow: 'Bookable SZX options',
    tocLabel: 'Booking options',
    heading: 'Check live rates for Shenzhen Airport (SZX) hotels',
    intro:
      'Shenzhen Bao’an (SZX) has no airside hotel, so every connected Hyatt property below requires clearing Chinese immigration first. Avoid booking a Hong Kong hotel on a single-entry 240-hour transit permit.',
    disclosure: DEFAULT_HOTEL_DISCLOSURE,
    items: [
      {
        name: 'Hyatt Regency Shenzhen Airport',
        badge: 'Landside · ~5 min walk to T3',
        badgeTone: 'warn',
        summary:
          'Flagship 5-star hotel linked directly to the west side of Terminal 3 via an indoor walkway, with soundproofed rooms, indoor pool, and English-speaking front desk.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/shenzhen-hotel-detail-17535038/hyatt-regency-shenzhen-airport/',
        subId: 'szx_hotels_card_regency_trip',
        toolId: 'D22508831',
        primary: true,
      },
      {
        name: 'Hyatt Place Shenzhen Airport',
        badge: 'Landside · GTC Gate 14 (T3)',
        badgeTone: 'warn',
        summary:
          'Walkable international-standard rooms connected on the east side near GTC Gate 14 and the Metro Line 11 express platform into downtown Shenzhen.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/shenzhen-hotel-detail-4690345/hyatt-place-shenzhen-airport/',
        subId: 'szx_hotels_card_place_trip',
        toolId: 'D22508838',
      },
      {
        name: 'Hyatt House Shenzhen Airport',
        badge: 'Landside · Suites & kitchenettes',
        badgeTone: 'neutral',
        summary:
          'Larger suites with kitchenettes in the same GTC Gate 14 complex beside Hyatt Place, ideal for families or 24 to 48 hour stopovers.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/shenzhen-hotel-detail-4690327/hyatt-house-shenzhen-airport/',
        subId: 'szx_hotels_card_house_trip',
        toolId: 'D22508866',
      },
    ],
    fallback: {
      label: 'Compare all hotels near Shenzhen Bao’an Airport (SZX) on Trip.com',
      program: 'tripcom',
      targetUrl:
        'https://www.trip.com/hotels/shenzhen-bao-an-international-airport/hotels-c30a1668740/',
      subId: 'szx_hotels_fallback_trip',
      toolId: 'D22508894',
    },
    sidebar: {
      heading: 'Compare SZX airport hotels',
      body: 'Jump to live booking links for Hyatt Regency T3, Hyatt Place, Hyatt House, and nearby SZX stays.',
      ctaLabel: 'See booking options',
      mode: 'jump',
    },
  },

  'sichuan-airlines-free-transit-hotel': {
    eyebrow: 'If your ticket does not qualify',
    tocLabel: 'Backup hotel options',
    heading: 'Backup airport hotels inside Chengdu Tianfu (TFU)',
    intro:
      'Separate tickets, excluded fare classes, or sold-out partner quotas leave you 50 km outside downtown Chengdu. Both walkable Joyhub hotels below sit landside inside the TFU airport complex (clear immigration first).',
    disclosure: AIRLINE_FALLBACK_DISCLOSURE,
    items: [
      {
        name: 'Tianfu Joyhub Cheer Hotel (TFU)',
        badge: 'Landside · Walkable at TFU',
        badgeTone: 'warn',
        summary:
          'Directly between T1, T2, and the GTC with zero shuttle wait; verified Tianfu (TFU / Jianyang) location.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/jianyang-hotel-detail-80785742/joyhub-cheer-hotel/',
        subId: '3u_free_card_cheer_trip',
        toolId: 'D22508901',
        primary: true,
      },
      {
        name: 'Tianfu Joyhub Air Hotel (TFU)',
        badge: 'Landside · Walkable at TFU',
        badgeTone: 'warn',
        summary:
          'Upscale sister hotel inside the same indoor TFU complex for quiet overnight rest between long-haul flights.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/jianyang-hotel-detail-81447587/joyhub-air-hotel/',
        subId: '3u_free_card_air_trip',
        toolId: 'D22508908',
      },
    ],
    fallback: {
      label: 'Compare all hotels near Chengdu Tianfu Airport (TFU) on Trip.com',
      program: 'tripcom',
      targetUrl:
        'https://www.trip.com/hotels/jianyang-tianfu-international-airport/hotels-c7744a13925589/',
      subId: '3u_free_fallback_tfu_trip',
      toolId: 'D22508929',
    },
  },

  'hainan-airlines-free-transit-hotel': {
    eyebrow: 'If your ticket does not qualify',
    tocLabel: 'Backup hotel options',
    heading: 'Backup airport hotels at Haikou (HAK) & Beijing (PEK)',
    intro:
      'Third-party OTA bookings often miss Hainan Airlines’ app-only Haikou benefit, and Beijing Capital (PEK) only offers discount coupons rather than a free room. Both options below are landside (verify entry eligibility first).',
    disclosure: AIRLINE_FALLBACK_DISCLOSURE,
    items: [
      {
        name: 'Haikou Meilan International Airport Hotel (T1/T2)',
        badge: 'HAK · ~240m walk to terminals',
        badgeTone: 'warn',
        summary:
          'Closest private hotel right beside Haikou Meilan terminals when OTA bookings are excluded or free quotas sell out during winter peak.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/haikou-hotel-detail-6390339/haikou-meilan-airport-hotel/',
        subId: 'hu_free_card_meilan_trip',
        toolId: 'D22508957',
        primary: true,
      },
      {
        name: 'Hilton Beijing Capital Airport (PEK)',
        badge: 'PEK · ~5 min 24h shuttle',
        badgeTone: 'warn',
        summary:
          'Connecting through Beijing Capital (PEK) on Hainan Airlines? Full-service overnight beside T3 with 24-hour free shuttles to T2 and T3.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/beijing-hotel-detail-369708/hilton-beijing-capital-airport/',
        subId: 'hu_free_card_hilton_trip',
        toolId: 'D22509006',
      },
    ],
    fallback: {
      label: 'Compare all hotels near Haikou Meilan Airport (HAK) on Trip.com',
      program: 'tripcom',
      targetUrl:
        'https://www.trip.com/hotels/haikou-meilan-international-airport/hotels-c42a1722020/',
      subId: 'hu_free_fallback_hak_trip',
      toolId: 'D22509020',
    },
  },

  'shenzhen-airlines-free-transit-hotel': {
    eyebrow: 'If your ticket does not qualify',
    tocLabel: 'Backup hotel options',
    heading: 'Backup airport hotels connected to Shenzhen Airport (SZX)',
    intro:
      'Separate tickets, Star Alliance codeshares, or layovers under 6 hours fall outside Shenzhen Airlines’ free hotel scheme. Both Hyatt properties below connect directly to Terminal 3 indoors (landside; clear immigration first).',
    disclosure: AIRLINE_FALLBACK_DISCLOSURE,
    items: [
      {
        name: 'Hyatt Regency Shenzhen Airport',
        badge: 'SZX · ~5 min indoor walk to T3',
        badgeTone: 'warn',
        summary:
          'Flagship quiet overnight directly linked to the west side of Terminal 3 with zero shuttle wait.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/shenzhen-hotel-detail-17535038/hyatt-regency-shenzhen-airport/',
        subId: 'zh_free_card_regency_trip',
        toolId: 'D22509055',
        primary: true,
      },
      {
        name: 'Hyatt Place Shenzhen Airport',
        badge: 'SZX · GTC Gate 14 (T3)',
        badgeTone: 'warn',
        summary:
          'Walkable rooms on the east side of Terminal 3 right beside the Metro Line 11 express train into Futian.',
        ctaLabel: 'Check on Trip.com',
        program: 'tripcom',
        targetUrl:
          'https://www.trip.com/hotels/shenzhen-hotel-detail-4690345/hyatt-place-shenzhen-airport/',
        subId: 'zh_free_card_place_trip',
        toolId: 'D22509090',
      },
    ],
    fallback: {
      label: 'Compare all hotels near Shenzhen Bao’an Airport (SZX) on Trip.com',
      program: 'tripcom',
      targetUrl:
        'https://www.trip.com/hotels/shenzhen-bao-an-international-airport/hotels-c30a1668740/',
      subId: 'zh_free_fallback_szx_trip',
      toolId: 'D22509146',
    },
  },

  'china-high-speed-rail-for-tourists': {
    eyebrow: 'Book with a foreign card',
    tocLabel: 'Booking options',
    heading: 'Check China high-speed train schedules on Trip.com',
    intro:
      'Trip.com lets you search schedules and book passport-linked e-tickets in English with a foreign Visa or Mastercard, skipping 12306’s multi-day passport verification queue.',
    disclosure: DEFAULT_RAIL_DISCLOSURE,
    items: [
      {
        name: 'China High-Speed Train Tickets (Trip.com)',
        badge: 'English checkout · Foreign cards',
        badgeTone: 'ok',
        summary:
          'Instant English booking and straightforward refunds for intercity layover routes such as Shanghai-Hangzhou, Beijing-Xi’an, and Guangzhou-Shenzhen.',
        ctaLabel: 'Check trains on Trip.com',
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/trains/china/',
        subId: 'hsr_card_trains_trip',
        toolId: 'D22509160',
        primary: true,
      },
    ],
    sidebar: {
      heading: 'Booking a layover train?',
      body: 'Search English schedules and pay with a foreign card on Trip.com without waiting for 12306 verification.',
      ctaLabel: 'Check train tickets',
      mode: 'direct',
      program: 'tripcom',
      targetUrl: 'https://www.trip.com/trains/china/',
      subId: 'hsr_sidebar_trains_trip',
      toolId: 'D22509230',
    },
  },

  /* ---- Wave 1: Great Wall Layover Transfers (Klook) & China eSIMs (Airalo) ---- */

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
