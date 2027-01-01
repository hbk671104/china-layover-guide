import { useMemo, useState } from 'react';
import {
  AIRLINE_HOTEL_RULES,
  LAYOVER_BANDS,
  getAirlineRule,
  type AirlineId,
  type LayoverBand,
} from '../data/transit-hotel-rules';
import {
  checkTransitHotelEligibility,
  type TransitHotelStatus,
} from '../lib/transit-hotel-checker';

const statusStyles: Record<TransitHotelStatus, string> = {
  eligible: 'border-ok/35 bg-ok-bg text-ok',
  'not-eligible': 'border-stop/35 bg-stop-bg text-stop',
  'needs-review': 'border-warn/35 bg-warn-bg text-warn',
};

const statusLabels: Record<TransitHotelStatus, string> = {
  eligible: 'Likely eligible',
  'not-eligible': 'Not eligible',
  'needs-review': 'Check caveats before counting on it',
};

function StatusIcon({ status }: { status: TransitHotelStatus }) {
  if (status === 'eligible') {
    return (
      <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
        <path
          d="M2.5 8.5l3.5 3.5 7.5-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (status === 'not-eligible') {
    return (
      <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
        <path
          d="M4 4l8 8M12 4l-8 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
      <path
        d="M8 3.5v5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="8" cy="12.4" r="1.1" fill="currentColor" />
    </svg>
  );
}

export default function TransitHotelChecker() {
  const [airlineId, setAirlineId] = useState<AirlineId>('air-china');
  const [hubCode, setHubCode] = useState<string>('PEK');
  const [layoverBand, setLayoverBand] = useState<LayoverBand>('6-to-24');
  const [singleTicketOperatedByCarrier, setSingleTicketOperatedByCarrier] = useState(true);
  const [isOvernight, setIsOvernight] = useState(true);
  const [advanceBooked, setAdvanceBooked] = useState(true);
  const [isDiscountOrAwardOrOta, setIsDiscountOrAwardOrOta] = useState(false);
  const [canEnterChina, setCanEnterChina] = useState(true);

  const selectedAirline = useMemo(() => getAirlineRule(airlineId), [airlineId]);

  const handleAirlineChange = (nextId: AirlineId) => {
    setAirlineId(nextId);
    const nextRule = getAirlineRule(nextId);
    setHubCode(nextRule.defaultHub);
  };

  const result = useMemo(
    () =>
      checkTransitHotelEligibility({
        airlineId,
        hubCode,
        layoverBand,
        singleTicketOperatedByCarrier,
        isOvernight,
        advanceBooked,
        isDiscountOrAwardOrOta,
        canEnterChina,
      }),
    [
      airlineId,
      hubCode,
      layoverBand,
      singleTicketOperatedByCarrier,
      isOvernight,
      advanceBooked,
      isDiscountOrAwardOrOta,
      canEnterChina,
    ],
  );

  const isTaiwan = Boolean(selectedAirline.isTaiwanCarrier);

  return (
    <section className="rounded-panel border border-line bg-surface p-6 shadow-soft sm:p-8">
      <p className="eyebrow">Free transit hotel check</p>
      <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
        Check your airline free hotel eligibility
      </h2>
      <p className="mt-2 max-w-[44rem] text-sm leading-relaxed text-muted">
        Pick your airline, transit hub, and ticket setup to see whether you qualify for a free
        layover room, which booking catches apply, and where to go next.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-3">
        <label className="block">
          <span className="field-label">Airline</span>
          <select
            value={airlineId}
            onChange={(event) => handleAirlineChange(event.target.value as AirlineId)}
            className="field mt-1.5"
          >
            {AIRLINE_HOTEL_RULES.map((airline) => (
              <option key={airline.id} value={airline.id}>
                {airline.name} ({airline.iata})
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="field-label">Transit airport</span>
          <select
            value={hubCode}
            onChange={(event) => setHubCode(event.target.value)}
            className="field mt-1.5"
          >
            {selectedAirline.hubs.map((hub) => (
              <option key={hub.code} value={hub.code}>
                {hub.label}
              </option>
            ))}
            {!isTaiwan && <option value="other">Other / unlisted airport</option>}
          </select>
        </label>

        <label className="block">
          <span className="field-label">Layover length</span>
          <select
            value={layoverBand}
            onChange={(event) => setLayoverBand(event.target.value as LayoverBand)}
            className="field mt-1.5"
            disabled={isTaiwan}
          >
            {LAYOVER_BANDS.map((band) => (
              <option key={band.id} value={band.id}>
                {band.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {!isTaiwan && (
        <fieldset className="mt-6">
          <legend className="field-label">Ticket and entry details</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-card border border-line bg-paper px-4 py-3 text-sm text-body transition-colors duration-200 hover:border-line-strong hover:bg-surface">
              <input
                type="checkbox"
                checked={singleTicketOperatedByCarrier}
                onChange={(event) => setSingleTicketOperatedByCarrier(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded-[4px] accent-brand"
              />
              <span>
                Single through-ticket ({selectedAirline.ticketPrefix}-xxx) operated by{' '}
                {selectedAirline.name}
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-card border border-line bg-paper px-4 py-3 text-sm text-body transition-colors duration-200 hover:border-line-strong hover:bg-surface">
              <input
                type="checkbox"
                checked={isOvernight}
                onChange={(event) => setIsOvernight(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded-[4px] accent-brand"
              />
              <span>Overnight layover (inbound &amp; onward flights on different calendar days)</span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-card border border-line bg-paper px-4 py-3 text-sm text-body transition-colors duration-200 hover:border-line-strong hover:bg-surface">
              <input
                type="checkbox"
                checked={advanceBooked}
                onChange={(event) => setAdvanceBooked(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded-[4px] accent-brand"
              />
              <span>Booking more than 24 hours before arrival (not a last-minute walk-up)</span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-card border border-line bg-paper px-4 py-3 text-sm text-body transition-colors duration-200 hover:border-line-strong hover:bg-surface">
              <input
                type="checkbox"
                checked={isDiscountOrAwardOrOta}
                onChange={(event) => setIsDiscountOrAwardOrOta(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded-[4px] accent-brand"
              />
              <span>Promo economy, mileage/award ticket, or third-party OTA booking</span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-card border border-line bg-paper px-4 py-3 text-sm text-body transition-colors duration-200 hover:border-line-strong hover:bg-surface sm:col-span-2">
              <input
                type="checkbox"
                checked={canEnterChina}
                onChange={(event) => setCanEnterChina(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded-[4px] accent-brand"
              />
              <span>
                I can legally enter mainland China (240-hour visa-free transit, 30-day visa-free,
                or a valid Chinese visa)
              </span>
            </label>
          </div>
        </fieldset>
      )}

      <div
        role="status"
        aria-live="polite"
        className={`mt-7 rounded-card border p-5 sm:p-6 ${statusStyles[result.status]}`}
      >
        <p className="flex items-start gap-2.5 font-display text-lg font-semibold">
          <span className="mt-1 shrink-0">
            <StatusIcon status={result.status} />
          </span>
          <span>{result.headline}</span>
        </p>
        <p className="mt-2 text-xs font-semibold tracking-[0.08em] uppercase opacity-80">
          {statusLabels[result.status]}
        </p>

        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-body">
          {result.reasons.map((reason) => (
            <li key={reason} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-current" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-5 grid gap-3 border-t border-current/15 pt-4 text-xs sm:grid-cols-2">
          {result.quickFacts.map((fact) => (
            <div key={fact.label} className="rounded-[10px] bg-surface/85 px-3 py-2.5 text-body">
              <dt className="font-semibold tracking-[0.04em] text-muted uppercase">{fact.label}</dt>
              <dd className="mt-1 leading-snug text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a href={result.primaryAction.href} className="btn btn-primary">
            {result.primaryAction.label}
            <span aria-hidden="true">→</span>
          </a>
          <a href={result.secondaryAction.href} className="btn btn-secondary">
            {result.secondaryAction.label}
          </a>
        </div>
      </div>

      <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-xs leading-relaxed text-faint">
        {result.disclaimers.map((disclaimer) => (
          <li key={disclaimer}>{disclaimer}</li>
        ))}
      </ul>
    </section>
  );
}
