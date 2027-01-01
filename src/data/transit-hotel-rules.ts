/**
 * Structured rules for China's airline free transit hotel programs.
 *
 * Every cutoff, ticket prefix, excluded booking class, and hub list mirrors our
 * published per-carrier guides so the interactive checker and editorial pages
 * never contradict each other.
 *
 * Last reviewed: 2027-01-01.
 */

export type AirlineId =
  | 'air-china'
  | 'china-eastern'
  | 'china-southern'
  | 'xiamenair'
  | 'sichuan-airlines'
  | 'hainan-airlines'
  | 'shenzhen-airlines'
  | 'china-airlines';

export type LayoverBand =
  | 'under-4'
  | '4-to-6'
  | '6-to-24'
  | '24-to-30'
  | '30-to-36'
  | '36-to-48'
  | '48-to-72'
  | '72-to-240'
  | 'over-240';

export interface LayoverBandOption {
  id: LayoverBand;
  label: string;
  /** Representative upper bound in hours used for range checks. */
  minHours: number;
  maxHours: number;
}

export const LAYOVER_BANDS: LayoverBandOption[] = [
  { id: 'under-4', label: 'Under 4 hours', minHours: 0, maxHours: 4 },
  { id: '4-to-6', label: '4 to 6 hours', minHours: 4, maxHours: 6 },
  { id: '6-to-24', label: '6 to 24 hours', minHours: 6, maxHours: 24 },
  { id: '24-to-30', label: '24 to 30 hours', minHours: 24, maxHours: 30 },
  { id: '30-to-36', label: '30 to 36 hours', minHours: 30, maxHours: 36 },
  { id: '36-to-48', label: '36 to 48 hours', minHours: 36, maxHours: 48 },
  { id: '48-to-72', label: '48 to 72 hours', minHours: 48, maxHours: 72 },
  { id: '72-to-240', label: '72 to 240 hours (3–10 days)', minHours: 72, maxHours: 240 },
  { id: 'over-240', label: 'Over 240 hours (10+ days)', minHours: 240, maxHours: 999 },
];

export interface HubRule {
  code: string;
  label: string;
  tier: 'standard' | 'discount-only' | 'limited' | 'none';
  /** Optional hub-specific window overrides (used by Hainan Airlines). */
  minHoursOverride?: number;
  maxHoursOverride?: number;
  note?: string;
  paidHotelGuideUrl?: string;
  paidHotelGuideLabel?: string;
  airportGuideUrl?: string;
}

export interface AirlineHotelRule {
  id: AirlineId;
  name: string;
  iata: string;
  ticketPrefix: string;
  isTaiwanCarrier?: boolean;
  guideUrl: string;
  guideLabel: string;
  defaultHub: string;
  hubs: HubRule[];
  minHours: number;
  /** Maximum international connection window in hours. */
  maxHoursIntl: number;
  /** Short window summary shown in quick facts. */
  windowSummary: string;
  /** Whether flights must depart on different calendar days. */
  requiresCrossDayOvernight: boolean;
  sameDayNote: string;
  /** Whether walk-ups at the airport counter are rejected. */
  strictAdvanceBooking: boolean;
  advanceCutoffLabel: string;
  bookingChannel: string;
  excludedClassesNote: string;
  awardTicketsEligible: boolean;
  directPurchaseRequired?: boolean;
  roomPolicy: string;
  deskLocation: string;
}

const PAID_HOTELS = {
  beijing: {
    url: '/guides/beijing-airport-layover-hotels/',
    label: 'Compare Beijing PEK & PKX airport hotels',
  },
  shanghai: {
    url: '/guides/shanghai-pudong-airport-layover-hotels/',
    label: 'Compare Shanghai Pudong (PVG) airport hotels',
  },
  guangzhou: {
    url: '/guides/guangzhou-baiyun-airport-layover-hotels/',
    label: 'Compare Guangzhou Baiyun (CAN) airport hotels',
  },
  chengdu: {
    url: '/guides/chengdu-tianfu-airport-layover-hotels/',
    label: 'Compare Chengdu Tianfu (TFU) airport hotels',
  },
  shenzhen: {
    url: '/guides/shenzhen-airport-layover-hotels/',
    label: 'Compare Shenzhen Bao’an (SZX) airport hotels',
  },
  hubFallback: {
    url: '/guides/china-airline-layover-hotel/#booking-options',
    label: 'See backup China airport hotel options',
  },
} as const;

export const AIRLINE_HOTEL_RULES: AirlineHotelRule[] = [
  {
    id: 'air-china',
    name: 'Air China',
    iata: 'CA',
    ticketPrefix: '999',
    guideUrl: '/guides/air-china-free-transit-hotel/',
    guideLabel: 'Open Air China step-by-step app guide',
    defaultHub: 'PEK',
    hubs: [
      {
        code: 'PEK',
        label: 'Beijing Capital (PEK)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.beijing.url,
        paidHotelGuideLabel: PAID_HOTELS.beijing.label,
        airportGuideUrl: '/airports/pek/',
      },
      {
        code: 'PKX',
        label: 'Beijing Daxing (PKX)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.beijing.url,
        paidHotelGuideLabel: PAID_HOTELS.beijing.label,
        airportGuideUrl: '/airports/pkx/',
      },
      {
        code: 'TFU',
        label: 'Chengdu Tianfu (TFU)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.chengdu.url,
        paidHotelGuideLabel: PAID_HOTELS.chengdu.label,
        airportGuideUrl: '/airports/tfu/',
      },
      {
        code: 'PVG',
        label: 'Shanghai Pudong (PVG)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.shanghai.url,
        paidHotelGuideLabel: PAID_HOTELS.shanghai.label,
        airportGuideUrl: '/airports/pvg/',
      },
      {
        code: 'HGH',
        label: 'Hangzhou (HGH)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'TSN',
        label: 'Tianjin (TSN)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'WNZ',
        label: 'Wenzhou (WNZ)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
    ],
    minHours: 6,
    maxHoursIntl: 30,
    windowSummary: '6–30h intl (6–24h domestic)',
    requiresCrossDayOvernight: false,
    sameDayNote: 'Same-day connections require the inbound flight to arrive before 08:00.',
    strictAdvanceBooking: true,
    advanceCutoffLabel: '24h+ ahead (50h+ Deluxe; no walk-ups)',
    bookingChannel: 'Air China English app (All Services → Transfer Service → Transit Hotel) or 95583',
    excludedClassesNote: 'Excludes booking classes O, I, X, N, mileage/award tickets, and infant tickets.',
    awardTicketsEligible: false,
    roomPolicy: '1 free night, breakfast & shuttle (Standard vs Deluxe by fare tier)',
    deskLocation: 'PEK T3-C 2F Public Arrivals near Exit B (hotline +86-10-95583)',
  },
  {
    id: 'china-southern',
    name: 'China Southern Airlines',
    iata: 'CZ',
    ticketPrefix: '784',
    guideUrl: '/guides/china-southern-free-transit-hotel/',
    guideLabel: 'Open China Southern step-by-step app guide',
    defaultHub: 'CAN',
    hubs: [
      {
        code: 'CAN',
        label: 'Guangzhou Baiyun (CAN)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.guangzhou.url,
        paidHotelGuideLabel: PAID_HOTELS.guangzhou.label,
        airportGuideUrl: '/airports/can/',
      },
      {
        code: 'PKX',
        label: 'Beijing Daxing (PKX)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.beijing.url,
        paidHotelGuideLabel: PAID_HOTELS.beijing.label,
        airportGuideUrl: '/airports/pkx/',
      },
      {
        code: 'SZX',
        label: 'Shenzhen Bao’an (SZX)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.shenzhen.url,
        paidHotelGuideLabel: PAID_HOTELS.shenzhen.label,
        airportGuideUrl: '/airports/szx/',
      },
      {
        code: 'URC',
        label: 'Urumqi (URC)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'SHE',
        label: 'Shenyang (SHE)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'WUH',
        label: 'Wuhan / Changsha / Zhengzhou / Dalian (secondary hubs)',
        tier: 'limited',
        note: 'Secondary China Southern hubs apply narrower route and class rules than Guangzhou (CAN). Confirm directly in the app before relying on a room.',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
    ],
    minHours: 6,
    maxHoursIntl: 240,
    windowSummary: '6–30h standard (up to 240h intl↔intl, 1st night)',
    requiresCrossDayOvernight: false,
    sameDayNote: 'Same-day connections require inbound arrival between 00:00 and 08:00 with at least 6 hours before onward departure.',
    strictAdvanceBooking: false,
    advanceCutoffLabel: 'Pre-book in app (walk-up possible at CAN Gate 50 if space)',
    bookingChannel: 'China Southern English app (e-Service → Transfer Accommodation)',
    excludedClassesNote: 'Ordinary paid economy and qualifying mileage tickets under one PNR usually qualify; codeshares and select domestic legs (such as Intl → CAN → Beijing) are excluded.',
    awardTicketsEligible: true,
    roomPolicy: '1 free night + breakfast + shuttle (economy twin-share; single upgrade paid)',
    deskLocation: 'CAN Terminal 2, 1F Gate 50 (near domestic arrival exit)',
  },
  {
    id: 'china-eastern',
    name: 'China Eastern / Shanghai Airlines',
    iata: 'MU / FM',
    ticketPrefix: '781',
    guideUrl: '/guides/china-eastern-free-transit-hotel/',
    guideLabel: 'Open China Eastern Chinese-app guide',
    defaultHub: 'PVG',
    hubs: [
      {
        code: 'PVG',
        label: 'Shanghai Pudong (PVG)',
        tier: 'standard',
        note: 'Shanghai Pudong enforces a minimum fare threshold (reported around RMB 1,800) that disqualifies many promotional OTA fares.',
        paidHotelGuideUrl: PAID_HOTELS.shanghai.url,
        paidHotelGuideLabel: PAID_HOTELS.shanghai.label,
        airportGuideUrl: '/airports/pvg/',
      },
      {
        code: 'SHA',
        label: 'Shanghai Hongqiao (SHA)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.shanghai.url,
        paidHotelGuideLabel: PAID_HOTELS.shanghai.label,
        airportGuideUrl: '/airports/sha/',
      },
      {
        code: 'PKX',
        label: 'Beijing Daxing (PKX)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.beijing.url,
        paidHotelGuideLabel: PAID_HOTELS.beijing.label,
        airportGuideUrl: '/airports/pkx/',
      },
      {
        code: 'XIY',
        label: "Xi'an Xianyang (XIY)",
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
        airportGuideUrl: '/airports/xiy/',
      },
      {
        code: 'KMG',
        label: 'Kunming (KMG)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'NKG',
        label: 'Nanjing / Wuxi (select routes)',
        tier: 'limited',
        note: 'Nanjing and Wuxi participate only on select routes. Verify your 781 ticket inside the Chinese app.',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
    ],
    minHours: 6,
    maxHoursIntl: 24,
    windowSummary: '6–24h (earliest available onward flight)',
    requiresCrossDayOvernight: false,
    sameDayNote: 'Same-day connections require inbound arrival before 03:00.',
    strictAdvanceBooking: true,
    advanceCutoffLabel: '12h+ before first flight (no walk-ups)',
    bookingChannel: 'China Eastern app switched to Chinese UI (search 中转住宿 → 中转服务)',
    excludedClassesNote: 'Excludes booking classes A, O, X, domestic H, award tickets, and discounted fares below the hub price floor (~RMB 1,800 at Shanghai).',
    awardTicketsEligible: false,
    roomPolicy: '1 free night + breakfast + shuttle (economy twin-share by default)',
    deskLocation: 'China Eastern transit counter in arrivals (hotline +86-21-20695530)',
  },
  {
    id: 'xiamenair',
    name: 'XiamenAir',
    iata: 'MF',
    ticketPrefix: '731',
    guideUrl: '/guides/xiamenair-free-transit-hotel/',
    guideLabel: 'Open XiamenAir 5-step app guide',
    defaultHub: 'XMN',
    hubs: [
      {
        code: 'XMN',
        label: 'Xiamen Gaoqi (XMN)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'FOC',
        label: 'Fuzhou (FOC)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'HGH',
        label: 'Hangzhou (HGH)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'JJN',
        label: 'Quanzhou (JJN)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'PKX',
        label: 'Beijing Daxing (PKX)',
        tier: 'none',
        note: 'Beijing Daxing (PKX) is not covered by XiamenAir’s standard free transit hotel program.',
        paidHotelGuideUrl: PAID_HOTELS.beijing.url,
        paidHotelGuideLabel: PAID_HOTELS.beijing.label,
        airportGuideUrl: '/airports/pkx/',
      },
    ],
    minHours: 6,
    maxHoursIntl: 24,
    windowSummary: '6–24h overnight cross-day only',
    requiresCrossDayOvernight: true,
    sameDayNote: 'Inbound and outbound flights must depart on different calendar days; same-day daytime layovers do not qualify for a hotel.',
    strictAdvanceBooking: false,
    advanceCutoffLabel: 'Pre-book in app or claim on arrival at XMN T3 Gate 7',
    bookingChannel: 'XiamenAir app / WeChat mini program (服务大厅 → 出行/中转 → 中转秘书)',
    excludedClassesNote: 'Excludes award/miles classes X, O, complimentary class E, charters, and flights operated by SkyTeam partners (international leg must be MF-operated).',
    awardTicketsEligible: false,
    roomPolicy: '1 free night + shuttle (twin-share economy; RMB 180 single-room supplement)',
    deskLocation: 'XMN Terminal 3, 1F Arrivals opposite Gate 7 (+86-592-5710109)',
  },
  {
    id: 'sichuan-airlines',
    name: 'Sichuan Airlines',
    iata: '3U',
    ticketPrefix: '876',
    guideUrl: '/guides/sichuan-airlines-free-transit-hotel/',
    guideLabel: 'Open Sichuan Airlines email & WeChat guide',
    defaultHub: 'TFU',
    hubs: [
      {
        code: 'TFU',
        label: 'Chengdu Tianfu (TFU)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.chengdu.url,
        paidHotelGuideLabel: PAID_HOTELS.chengdu.label,
        airportGuideUrl: '/airports/tfu/',
      },
      {
        code: 'CTU',
        label: 'Chengdu Shuangliu (CTU)',
        tier: 'standard',
        note: 'Dual-airport TFU ↔ CTU transits are covered, and you can usually choose a partner hotel near either airport (allow 1–1.5h between airports).',
        paidHotelGuideUrl: PAID_HOTELS.chengdu.url,
        paidHotelGuideLabel: PAID_HOTELS.chengdu.label,
      },
    ],
    minHours: 6,
    maxHoursIntl: 240,
    windowSummary: '6–240h intl (6–48h domestic), 1 free night',
    requiresCrossDayOvernight: false,
    sameDayNote: 'Covers 1 free night on qualifying 6–240h international connections (6–48h domestic).',
    strictAdvanceBooking: true,
    advanceCutoffLabel: 'Book ahead (email 3–7 days prior; walk-ups often refused)',
    bookingChannel: 'Email e-bookingservice@sichuanair.com, WeChat mini program (中转酒店), or +86-28-95378',
    excludedClassesNote: 'Must be an 876 through-ticket operated by Sichuan Airlines (3U); daily partner hotel quotas at TFU fill quickly during holidays.',
    awardTicketsEligible: false,
    roomPolicy: '1 free night + breakfast + shuttle (twin-share economy; single upgrade paid)',
    deskLocation: 'TFU Ground Transportation Center (GTC) partner hotel shuttles',
  },
  {
    id: 'hainan-airlines',
    name: 'Hainan Airlines',
    iata: 'HU',
    ticketPrefix: '880',
    guideUrl: '/guides/hainan-airlines-free-transit-hotel/',
    guideLabel: 'Open Hainan Airlines hub-by-hub guide',
    defaultHub: 'HAK',
    hubs: [
      {
        code: 'HAK',
        label: 'Haikou Meilan (HAK)',
        tier: 'standard',
        minHoursOverride: 4,
        maxHoursOverride: 72,
        note: 'Haikou gives 1 free night (twin-share; ~RMB 200 single supplement) or RMB 100 dining voucher on >4h–72h intl/regional layovers, and RMB 60 dining voucher for ≤4h. Usually requires tickets bought directly in the Hainan Airlines app.',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'CKG',
        label: 'Chongqing Jiangbei (CKG)',
        tier: 'standard',
        minHoursOverride: 6,
        maxHoursOverride: 48,
        note: 'Chongqing gives 1 free night (壹宿) OR a free sightseeing tour (怡游) on 6–48h connections (live Chongqing Fly voucher card lists 8–48h overnight). Hotel and tour cannot be combined; claim 24h+ ahead via Chongqing Fly WeChat mini program.',
        paidHotelGuideUrl: PAID_HOTELS.hubFallback.url,
        paidHotelGuideLabel: PAID_HOTELS.hubFallback.label,
      },
      {
        code: 'PEK',
        label: 'Beijing Capital (PEK)',
        tier: 'discount-only',
        note: 'At Beijing (PEK), Hainan Airlines provides partner hotel discount coupons (such as H Rewards / Steigenberger), NOT a guaranteed free night for ordinary economy passengers.',
        paidHotelGuideUrl: PAID_HOTELS.beijing.url,
        paidHotelGuideLabel: PAID_HOTELS.beijing.label,
        airportGuideUrl: '/airports/pek/',
      },
      {
        code: 'SZX',
        label: 'Shenzhen (SZX) / Xi’an (XIY)',
        tier: 'limited',
        note: 'Shenzhen and Xi’an only run seasonal or route-specific perks on Hainan Airlines. Check your booking inside the Hainan app after ticketing.',
        paidHotelGuideUrl: PAID_HOTELS.shenzhen.url,
        paidHotelGuideLabel: PAID_HOTELS.shenzhen.label,
      },
    ],
    minHours: 4,
    maxHoursIntl: 72,
    windowSummary: 'HAK >4–72h · CKG 6–48h · PEK discounts only',
    requiresCrossDayOvernight: false,
    sameDayNote: 'Haikou enforces a 06:00 check-in cutoff rule (check in before 06:00 → checkout 12:00 same day; after 06:00 → checkout 12:00 next day).',
    strictAdvanceBooking: true,
    advanceCutoffLabel: '24h+ ahead via airport WeChat mini program',
    bookingChannel: 'Buy in Hainan app → claim QR in 海口美兰机场 (HAK) or 重庆飞 (CKG) WeChat mini program',
    excludedClassesNote: 'Flagship Haikou benefits generally require purchasing your ticket directly in the official Hainan Airlines app; third-party OTA tickets (Expedia, Trip.com) are frequently excluded.',
    awardTicketsEligible: false,
    directPurchaseRequired: true,
    roomPolicy: 'Hub-dependent: HAK/CKG 1 free night (twin-share); PEK discount vouchers only',
    deskLocation: 'Airport transit counter / partner hotel desk (hotline +86-898-95339)',
  },
  {
    id: 'shenzhen-airlines',
    name: 'Shenzhen Airlines',
    iata: 'ZH',
    ticketPrefix: '479',
    guideUrl: '/guides/shenzhen-airlines-free-transit-hotel/',
    guideLabel: 'Open Shenzhen Airlines SZX booking guide',
    defaultHub: 'SZX',
    hubs: [
      {
        code: 'SZX',
        label: 'Shenzhen Bao’an (SZX)',
        tier: 'standard',
        paidHotelGuideUrl: PAID_HOTELS.shenzhen.url,
        paidHotelGuideLabel: PAID_HOTELS.shenzhen.label,
        airportGuideUrl: '/airports/szx/',
      },
    ],
    minHours: 6,
    maxHoursIntl: 36,
    windowSummary: '6–36h intl (6–24h domestic) at SZX',
    requiresCrossDayOvernight: false,
    sameDayNote: 'Measured from first-flight arrival to onward scheduled departure (6–36h inclusive for international/regional itineraries).',
    strictAdvanceBooking: false,
    advanceCutoffLabel: 'Pre-book online/WeChat (walk-up subject to quota at T3)',
    bookingChannel: 'Official English Transfer Hotel portal or WeChat mini program (中转住宿)',
    excludedClassesNote: 'Both connecting segments must be operated by Shenzhen Airlines (ZH) on 479 stock; Star Alliance or Air China partner-operated codeshares usually do not qualify.',
    awardTicketsEligible: false,
    roomPolicy: '1 free night + shuttle + breakfast per hotel policy (twin-share economy)',
    deskLocation: 'SZX Terminal 3, Level 4 Departure Hall, west of Island E near Gate E24 (hotline 95361)',
  },
  {
    id: 'china-airlines',
    name: 'China Airlines (Taiwan, CI)',
    iata: 'CI',
    ticketPrefix: '297',
    isTaiwanCarrier: true,
    guideUrl: '/guides/china-airline-layover-hotel/',
    guideLabel: 'Read China Airlines vs 7 mainland carriers',
    defaultHub: 'TPE',
    hubs: [
      {
        code: 'TPE',
        label: 'Taipei Taoyuan (TPE)',
        tier: 'none',
        note: 'China Airlines (CI) is Taiwan’s carrier, not a mainland Chinese airline. It does not grant a free hotel simply because a layover is long.',
        paidHotelGuideUrl: '/guides/china-airline-layover-hotel/',
        paidHotelGuideLabel: 'Compare Taiwan CI vs mainland carriers',
      },
    ],
    minHours: 7,
    maxHoursIntl: 24,
    windowSummary: 'No automatic free transit hotel (free 7–24h Taipei tour instead)',
    requiresCrossDayOvernight: false,
    sameDayNote: 'Taiwan Tourism / China Airlines offers a free half-day Taipei tour on 7–24h connections (booked 10–45 days ahead), plus a separately booked Discover Taiwan stopover package.',
    strictAdvanceBooking: true,
    advanceCutoffLabel: 'Half-day tour: 10–45 days ahead',
    bookingChannel: 'China Airlines Taiwan Free Half-Day Tour / Discover Taiwan stopover page',
    excludedClassesNote: 'Mainland China’s 240-hour visa-free transit does not apply in Taipei; Taiwan runs its own entry rules.',
    awardTicketsEligible: false,
    roomPolicy: 'No complimentary transit hotel for ordinary long layovers',
    deskLocation: 'Taipei Taoyuan (TPE) transit / tourism tour desk',
  },
];

export function getAirlineRule(airlineId: AirlineId): AirlineHotelRule {
  const rule = AIRLINE_HOTEL_RULES.find((entry) => entry.id === airlineId);
  if (!rule) {
    throw new Error(`Unknown airline id: ${airlineId}`);
  }
  return rule;
}
