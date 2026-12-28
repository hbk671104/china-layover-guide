import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  AFFILIATE_REL,
  NON_MONETIZED_GUIDE_SLUGS,
  TRAVELPAYOUTS_MARKER,
  TRAVELPAYOUTS_PROJECT_ID,
  TRIPCOM_ALLIANCE_ID,
  TRIPCOM_SITE_ID,
  buildAffiliateUrl,
  isValidSubId,
  isValidTripcomToolId,
} from './affiliates';
import { GUIDE_OFFERS, getGuideOffers } from '../data/guide-offers';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const GUIDES_DIR = path.resolve(HERE, '..', 'content', 'guides');

describe('buildAffiliateUrl', () => {
  it('builds a canonical Travelpayouts Klook deep link with marker, trs, and sub_id', () => {
    const url = buildAffiliateUrl({
      program: 'klook',
      targetUrl:
        'https://www.klook.com/en-US/hotels/detail/575404-da-zhong-pudong-airport-hotel-shanghai/',
      subId: 'pvg_hotels_card_dazhong',
    });

    const parsed = new URL(url);
    expect(parsed.origin + parsed.pathname).toBe('https://tp.media/r');
    expect(parsed.searchParams.get('campaign_id')).toBe('137');
    expect(parsed.searchParams.get('marker')).toBe(TRAVELPAYOUTS_MARKER);
    expect(parsed.searchParams.get('p')).toBe('4110');
    expect(parsed.searchParams.get('sub_id')).toBe('pvg_hotels_card_dazhong');
    expect(parsed.searchParams.get('trs')).toBe(TRAVELPAYOUTS_PROJECT_ID);
    expect(parsed.searchParams.get('u')).toBe(
      'https://www.klook.com/en-US/hotels/detail/575404-da-zhong-pudong-airport-hotel-shanghai/',
    );
  });

  it('builds a canonical Travelpayouts Airalo deep link', () => {
    const url = buildAffiliateUrl({
      program: 'airalo',
      targetUrl: 'https://www.airalo.com/china-esim',
      subId: 'best_esim_card_airalo',
    });

    const parsed = new URL(url);
    expect(parsed.searchParams.get('campaign_id')).toBe('541');
    expect(parsed.searchParams.get('p')).toBe('8310');
    expect(parsed.searchParams.get('sub_id')).toBe('best_esim_card_airalo');
    expect(parsed.searchParams.get('u')).toBe('https://www.airalo.com/china-esim');
  });

  it('builds a canonical Trip.com direct deep link with registered per-link trip_sub3', () => {
    const url = buildAffiliateUrl({
      program: 'tripcom',
      targetUrl: 'https://www.trip.com/hotels/shanghai-hotel-detail-130032619/aerotel-shanghai/',
      subId: 'pvg_hotels_card_aerotel_trip',
      toolId: 'D22508446',
    });

    const parsed = new URL(url);
    expect(parsed.origin + parsed.pathname).toBe(
      'https://www.trip.com/hotels/shanghai-hotel-detail-130032619/aerotel-shanghai/',
    );
    expect(parsed.searchParams.get('Allianceid')).toBe(TRIPCOM_ALLIANCE_ID);
    expect(parsed.searchParams.get('SID')).toBe(TRIPCOM_SITE_ID);
    expect(parsed.searchParams.get('trip_sub1')).toBe('pvg_hotels_card_aerotel_trip');
    expect(parsed.searchParams.get('trip_sub3')).toBe('D22508446');
  });

  it('requires a valid registered Trip.com toolId (trip_sub3)', () => {
    expect(isValidTripcomToolId('D22508446')).toBe(true);
    expect(isValidTripcomToolId('bad')).toBe(false);

    expect(() =>
      buildAffiliateUrl({
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/',
        subId: 'valid_sub_id',
      }),
    ).toThrow(/toolId/);
  });

  it('rejects invalid sub_id formats', () => {
    expect(isValidSubId('pvg_hotels_card_aerotel_trip')).toBe(true);
    expect(isValidSubId('PVG-Hotel')).toBe(false);
    expect(isValidSubId('ab')).toBe(false);
    expect(() =>
      buildAffiliateUrl({
        program: 'tripcom',
        targetUrl: 'https://www.trip.com/hotels/',
        subId: 'Bad-Sub-ID',
        toolId: 'D22508446',
      }),
    ).toThrow(/sub_id/);
  });

  it('rejects mismatched hosts and non-HTTPS URLs', () => {
    expect(() =>
      buildAffiliateUrl({
        program: 'airalo',
        targetUrl: 'https://www.klook.com/en-US/',
        subId: 'valid_sub_id',
      }),
    ).toThrow(/not allowed/);

    expect(() =>
      buildAffiliateUrl({
        program: 'tripcom',
        targetUrl: 'https://www.ctrip.com/hotels/',
        subId: 'valid_sub_id',
        toolId: 'D22508446',
      }),
    ).toThrow(/not allowed/);

    expect(() =>
      buildAffiliateUrl({
        program: 'airalo',
        targetUrl: 'http://www.airalo.com/china-esim',
        subId: 'valid_sub_id',
      }),
    ).toThrow(/https/);
  });

  it('enforces the required rel attribute token set', () => {
    expect(AFFILIATE_REL).toBe('sponsored nofollow noopener');
  });
});

describe('GUIDE_OFFERS guardrails', () => {
  it('never registers offers on pure visa, transit-rule, or legal guides', () => {
    for (const slug of NON_MONETIZED_GUIDE_SLUGS) {
      expect(GUIDE_OFFERS[slug]).toBeUndefined();
      expect(getGuideOffers(slug)).toBeUndefined();
    }
  });

  it('maps only to real guide files with globally unique sub_ids and unique Trip.com toolIds', async () => {
    const files = new Set(
      (await readdir(GUIDES_DIR))
        .filter((file) => /\.mdx?$/.test(file))
        .map((file) => file.replace(/\.mdx?$/, '')),
    );

    const seenSubIds = new Set<string>();
    const seenTripToolIds = new Set<string>();

    const checkPlacement = (placement: {
      program: 'klook' | 'airalo' | 'tripcom';
      targetUrl: string;
      subId: string;
      toolId?: string;
    }) => {
      expect(seenSubIds.has(placement.subId), `Duplicate sub_id: ${placement.subId}`).toBe(false);
      seenSubIds.add(placement.subId);

      if (placement.program === 'tripcom') {
        expect(placement.toolId, `Missing toolId on Trip.com link ${placement.subId}`).toBeDefined();
        expect(
          seenTripToolIds.has(placement.toolId!),
          `Reused Trip.com toolId ${placement.toolId} on ${placement.subId}`,
        ).toBe(false);
        seenTripToolIds.add(placement.toolId!);
      }

      expect(() => buildAffiliateUrl(placement)).not.toThrow();
    };

    for (const [slug, config] of Object.entries(GUIDE_OFFERS)) {
      expect(files.has(slug), `Unknown guide slug in GUIDE_OFFERS: ${slug}`).toBe(true);
      expect(config.items.length).toBeGreaterThan(0);

      for (const item of config.items) {
        checkPlacement(item);
        if (item.secondaryCta) checkPlacement(item.secondaryCta);
      }

      if (config.fallback) checkPlacement(config.fallback);

      if (config.sidebar?.mode === 'direct') {
        expect(config.sidebar.program).toBeDefined();
        expect(config.sidebar.targetUrl).toBeDefined();
        expect(config.sidebar.subId).toBeDefined();
        checkPlacement({
          program: config.sidebar.program!,
          targetUrl: config.sidebar.targetUrl!,
          subId: config.sidebar.subId!,
          toolId: config.sidebar.toolId,
        });
      }

      if (config.topBar?.mode === 'direct') {
        expect(config.topBar.program).toBeDefined();
        expect(config.topBar.targetUrl).toBeDefined();
        expect(config.topBar.subId).toBeDefined();
        checkPlacement({
          program: config.topBar.program!,
          targetUrl: config.topBar.targetUrl!,
          subId: config.topBar.subId!,
          toolId: config.topBar.toolId,
        });
      }
    }

    expect(seenTripToolIds.size).toBe(58);
  });

  it('uses house style (no em dashes) across all commercial offer copy', () => {
    const serialized = JSON.stringify(GUIDE_OFFERS);
    expect(serialized).not.toContain('\u2014');
  });

  it('keeps pure visa and rule guide Markdown files completely free of affiliate tracking links', async () => {
    for (const slug of NON_MONETIZED_GUIDE_SLUGS) {
      const content = await readFile(path.join(GUIDES_DIR, `${slug}.md`), 'utf8');
      expect(content, `Affiliate link found in blacklisted guide: ${slug}`).not.toMatch(
        /tp\.media|klook\.tpx\.lt|airalo\.tpx\.lt|Allianceid=/,
      );
    }
  });
});
