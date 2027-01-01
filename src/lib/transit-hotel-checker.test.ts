import { describe, expect, it } from 'vitest';
import { AIRLINE_HOTEL_RULES } from '../data/transit-hotel-rules';
import {
  checkTransitHotelEligibility,
  type TransitHotelInput,
} from './transit-hotel-checker';

function baseInput(overrides: Partial<TransitHotelInput> = {}): TransitHotelInput {
  return {
    airlineId: 'air-china',
    hubCode: 'PEK',
    layoverBand: '6-to-24',
    singleTicketOperatedByCarrier: true,
    isOvernight: true,
    advanceBooked: true,
    isDiscountOrAwardOrOta: false,
    canEnterChina: true,
    ...overrides,
  };
}

describe('checkTransitHotelEligibility', () => {
  it('marks a standard qualifying Air China PEK connection as eligible', () => {
    const result = checkTransitHotelEligibility(baseInput());
    expect(result.status).toBe('eligible');
    expect(result.primaryAction.href).toBe('/guides/air-china-free-transit-hotel/');
    expect(result.secondaryAction.href).toBe('/guides/beijing-airport-layover-hotels/');
  });

  it('rejects Air China last-minute walk-ups inside 24 hours and routes to paid Beijing hotels', () => {
    const result = checkTransitHotelEligibility(
      baseInput({ airlineId: 'air-china', hubCode: 'PEK', advanceBooked: false }),
    );
    expect(result.status).toBe('not-eligible');
    expect(result.headline).toMatch(/walk-up/i);
    expect(result.primaryAction.href).toBe('/guides/beijing-airport-layover-hotels/');
  });

  it('flags Taiwan China Airlines (CI) clearly as not eligible for an automatic mainland transit hotel', () => {
    const result = checkTransitHotelEligibility(
      baseInput({ airlineId: 'china-airlines', hubCode: 'TPE' }),
    );
    expect(result.status).toBe('not-eligible');
    expect(result.headline).toMatch(/Taiwan/i);
    expect(result.secondaryAction.href).toBe('/guides/air-china-free-transit-hotel/');
  });

  it('rejects separate tickets or partner codeshares and recommends hub paid hotels', () => {
    const result = checkTransitHotelEligibility(
      baseInput({
        airlineId: 'china-eastern',
        hubCode: 'PVG',
        singleTicketOperatedByCarrier: false,
      }),
    );
    expect(result.status).toBe('not-eligible');
    expect(result.primaryAction.href).toBe('/guides/shanghai-pudong-airport-layover-hotels/');
  });

  it('rejects travelers who cannot clear Chinese immigration and points to visa checker', () => {
    const result = checkTransitHotelEligibility(
      baseInput({ airlineId: 'china-southern', hubCode: 'CAN', canEnterChina: false }),
    );
    expect(result.status).toBe('not-eligible');
    expect(result.primaryAction.href).toBe('/transit-visa/');
    expect(result.secondaryAction.href).toBe('/guides/guangzhou-baiyun-airport-layover-hotels/');
  });

  it('rejects XiamenAir same-day daytime layovers (cross-day overnight rule)', () => {
    const result = checkTransitHotelEligibility(
      baseInput({ airlineId: 'xiamenair', hubCode: 'XMN', isOvernight: false }),
    );
    expect(result.status).toBe('not-eligible');
    expect(result.headline).toMatch(/overnight/i);
  });

  it('rejects XiamenAir at Beijing Daxing (PKX) as unsupported hub', () => {
    const result = checkTransitHotelEligibility(
      baseInput({ airlineId: 'xiamenair', hubCode: 'PKX' }),
    );
    expect(result.status).toBe('not-eligible');
    expect(result.primaryAction.href).toBe('/guides/beijing-airport-layover-hotels/');
  });

  it('supports Sichuan Airlines 72–240h international window at Chengdu TFU', () => {
    const result = checkTransitHotelEligibility(
      baseInput({
        airlineId: 'sichuan-airlines',
        hubCode: 'TFU',
        layoverBand: '72-to-240',
      }),
    );
    expect(result.status).toBe('needs-review');
    expect(result.reasons.some((reason) => reason.includes('1 free night'))).toBe(true);
    expect(result.primaryAction.href).toBe('/guides/sichuan-airlines-free-transit-hotel/');
  });

  it('supports Hainan Airlines 4–6h window at Haikou (HAK) and flags PEK as discount-only', () => {
    const hak = checkTransitHotelEligibility(
      baseInput({ airlineId: 'hainan-airlines', hubCode: 'HAK', layoverBand: '4-to-6' }),
    );
    expect(hak.status).toBe('eligible');

    const hakShort = checkTransitHotelEligibility(
      baseInput({ airlineId: 'hainan-airlines', hubCode: 'HAK', layoverBand: 'under-4' }),
    );
    expect(hakShort.status).toBe('needs-review');
    expect(hakShort.headline).toMatch(/RMB 60/i);

    const pek = checkTransitHotelEligibility(
      baseInput({ airlineId: 'hainan-airlines', hubCode: 'PEK', layoverBand: '6-to-24' }),
    );
    expect(pek.status).toBe('needs-review');
    expect(pek.headline).toMatch(/discounts/i);
    expect(pek.primaryAction.href).toBe('/guides/beijing-airport-layover-hotels/');
  });

  it('supports Shenzhen Airlines 30–36h window at SZX and rejects 36–48h', () => {
    const ok = checkTransitHotelEligibility(
      baseInput({ airlineId: 'shenzhen-airlines', hubCode: 'SZX', layoverBand: '30-to-36' }),
    );
    expect(ok.status).toBe('eligible');

    const tooLong = checkTransitHotelEligibility(
      baseInput({ airlineId: 'shenzhen-airlines', hubCode: 'SZX', layoverBand: '36-to-48' }),
    );
    expect(tooLong.status).toBe('not-eligible');
    expect(tooLong.primaryAction.href).toBe('/guides/shenzhen-airport-layover-hotels/');
  });

  it('flags discounted or OTA tickets as needs-review across mainland carriers', () => {
    const mu = checkTransitHotelEligibility(
      baseInput({
        airlineId: 'china-eastern',
        hubCode: 'PVG',
        isDiscountOrAwardOrOta: true,
      }),
    );
    expect(mu.status).toBe('needs-review');
    expect(mu.reasons.some((reason) => reason.includes('RMB 1,800'))).toBe(true);
  });

  it('exposes valid guide URLs for all 8 configured carriers', () => {
    expect(AIRLINE_HOTEL_RULES).toHaveLength(8);
    for (const rule of AIRLINE_HOTEL_RULES) {
      expect(rule.guideUrl.startsWith('/guides/')).toBe(true);
      expect(rule.hubs.some((hub) => hub.code === rule.defaultHub)).toBe(true);
    }
  });
});
