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
  TRIPCOM_TOOL_ID,
  buildAffiliateUrl,
  isValidSubId,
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

  it('builds a canonical Trip.com direct deep link with Allianceid, SID, trip_sub1, and trip_sub3', () => {
    const url = buildAffiliateUrl({
      program: 'tripcom',
      targetUrl: 'https://www.trip.com/hotels/shanghai-hotel-detail-130032619/aerotel-shanghai/',
      subId: 'pvg_hotels_card_aerotel_trip',
    });

    const parsed = new URL(url);
    expect(parsed.origin + parsed.pathname).toBe(
      'https://www.trip.com/hotels/shanghai-hotel-detail-130032619/aerotel-shanghai/',
    );
    expect(parsed.searchParams.get('Allianceid')).toBe(TRIPCOM_ALLIANCE_ID);
    expect(parsed.searchParams.get('SID')).toBe(TRIPCOM_SITE_ID);
    expect(parsed.searchParams.get('trip_sub1')).toBe('pvg_hotels_card_aerotel_trip');
    expect(parsed.searchParams.get('trip_sub3')).toBe(TRIPCOM_TOOL_ID);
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

  it('maps only to real guide files and generates valid, unique sub_ids', async () => {
    const files = new Set(
      (await readdir(GUIDES_DIR))
        .filter((file) => /\.mdx?$/.test(file))
        .map((file) => file.replace(/\.mdx?$/, '')),
    );

    const seenSubIds = new Set<string>();
    const registerSubId = (subId: string) => {
      expect(seenSubIds.has(subId), `Duplicate sub_id: ${subId}`).toBe(false);
      seenSubIds.add(subId);
    };

    for (const [slug, config] of Object.entries(GUIDE_OFFERS)) {
      expect(files.has(slug), `Unknown guide slug in GUIDE_OFFERS: ${slug}`).toBe(true);
      expect(config.items.length).toBeGreaterThan(0);

      for (const item of config.items) {
        registerSubId(item.subId);
        expect(() =>
          buildAffiliateUrl({
            program: item.program,
            targetUrl: item.targetUrl,
            subId: item.subId,
          }),
        ).not.toThrow();

        if (item.secondaryCta) {
          registerSubId(item.secondaryCta.subId);
          expect(() =>
            buildAffiliateUrl({
              program: item.secondaryCta!.program,
              targetUrl: item.secondaryCta!.targetUrl,
              subId: item.secondaryCta!.subId,
            }),
          ).not.toThrow();
        }
      }

      if (config.fallback) {
        registerSubId(config.fallback.subId);
        expect(() =>
          buildAffiliateUrl({
            program: config.fallback!.program,
            targetUrl: config.fallback!.targetUrl,
            subId: config.fallback!.subId,
          }),
        ).not.toThrow();
      }

      if (config.sidebar?.mode === 'direct') {
        expect(config.sidebar.program).toBeDefined();
        expect(config.sidebar.targetUrl).toBeDefined();
        expect(config.sidebar.subId).toBeDefined();
        registerSubId(config.sidebar.subId!);
        expect(() =>
          buildAffiliateUrl({
            program: config.sidebar!.program!,
            targetUrl: config.sidebar!.targetUrl!,
            subId: config.sidebar!.subId!,
          }),
        ).not.toThrow();
      }
    }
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
