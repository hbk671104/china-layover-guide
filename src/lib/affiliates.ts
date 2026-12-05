/**
 * Centralized affiliate link builder and trust guardrails.
 *
 * All commercial links render statically in HTML (immune to Astro ClientRouter
 * transitions) with explicit `rel="sponsored nofollow noopener"` and structured
 * `sub_id` tags so Travelpayouts reporting attributes clicks to exact pages and
 * placements.
 */

export const TRAVELPAYOUTS_MARKER = '812569';
export const TRAVELPAYOUTS_PROJECT_ID = '607436';
export const AFFILIATE_REL = 'sponsored nofollow noopener';

export type AffiliateProgramId = 'klook' | 'airalo';

export interface AffiliateProgramConfig {
  id: AffiliateProgramId;
  network: 'travelpayouts';
  brandName: string;
  campaignId: string;
  placementId: string;
  allowedHosts: readonly string[];
}

export const AFFILIATE_PROGRAMS: Record<AffiliateProgramId, AffiliateProgramConfig> = {
  klook: {
    id: 'klook',
    network: 'travelpayouts',
    brandName: 'Klook',
    campaignId: '137',
    placementId: '4110',
    allowedHosts: ['www.klook.com', 'klook.com'],
  },
  airalo: {
    id: 'airalo',
    network: 'travelpayouts',
    brandName: 'Airalo',
    campaignId: '541',
    placementId: '8310',
    allowedHosts: ['www.airalo.com', 'airalo.com'],
  },
};

/**
 * Hard trust boundary: pure visa, immigration, entry-eligibility, and legal
 * registration guides must NEVER carry affiliate links or commercial offers.
 */
export const NON_MONETIZED_GUIDE_SLUGS = new Set<string>([
  '240-hour-visa-free-transit',
  '24-hour-vs-240-hour-visa-free-transit',
  '30-day-visa-free-vs-240-hour-transit',
  '240-hour-transit-ports-and-permitted-areas',
  'third-country-rule-for-china-transit',
  'china-visa-free-countries',
  'china-regional-visa-free-schemes',
  'china-transit-mistakes-that-get-you-denied',
  'visa-free-vs-visa-china',
  'hotel-registration-for-foreigners-in-china',
  'can-you-leave-the-airport-during-a-china-layover',
]);

const SUB_ID_PATTERN = /^[a-z0-9_]{3,40}$/;

export interface BuildAffiliateUrlInput {
  program: AffiliateProgramId;
  targetUrl: string;
  subId: string;
}

export function isValidSubId(subId: string): boolean {
  return SUB_ID_PATTERN.test(subId);
}

export function buildAffiliateUrl({ program, targetUrl, subId }: BuildAffiliateUrlInput): string {
  const config = AFFILIATE_PROGRAMS[program];
  if (!config) {
    throw new Error(`Unknown affiliate program: ${String(program)}`);
  }

  if (!isValidSubId(subId)) {
    throw new Error(
      `Invalid affiliate sub_id "${subId}". Use 3-40 lowercase alphanumeric/underscore characters.`,
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(targetUrl);
  } catch {
    throw new Error(`Invalid affiliate targetUrl: "${targetUrl}"`);
  }

  if (parsed.protocol !== 'https:') {
    throw new Error(`Affiliate targetUrl must use https:// (got "${targetUrl}")`);
  }

  if (!config.allowedHosts.includes(parsed.hostname)) {
    throw new Error(
      `Host "${parsed.hostname}" is not allowed for program "${program}" (expected ${config.allowedHosts.join(', ')})`,
    );
  }

  const params = new URLSearchParams({
    campaign_id: config.campaignId,
    marker: TRAVELPAYOUTS_MARKER,
    p: config.placementId,
    sub_id: subId,
    trs: TRAVELPAYOUTS_PROJECT_ID,
    u: parsed.toString(),
  });

  return `https://tp.media/r?${params.toString()}`;
}
