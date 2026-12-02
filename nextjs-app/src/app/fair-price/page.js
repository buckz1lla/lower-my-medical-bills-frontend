"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { findRate, formatUsd, ratesSource, searchRates } from "@/lib/medicareRates";

const parseAmount = (text) => {
  const amount = parseFloat(String(text).replace(/[$,\s]/g, ""));
  return Number.isFinite(amount) && amount > 0 ? amount : null;
};

const timesLabel = (amount, base) => `${(amount / base).toFixed(1)} times`;

export default function MedicareRateLookupPage() {
  const searchParams = useSearchParams();
  const initial = findRate(searchParams.get("cpt"));
  const [query, setQuery] = useState(initial ? initial.description : "");
  const [selected, setSelected] = useState(initial);
  const [billed, setBilled] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = useMemo(() => (selected ? [] : searchRates(query)), [query, selected]);
  const amount = parseAmount(billed);
  const noMatch = !selected && query.trim().length >= 2 && suggestions.length === 0;

  const choose = (row) => {
    setSelected(row);
    setQuery(row.description);
    setShowSuggestions(false);
  };

  const handleQueryChange = (event) => {
    const value = event.target.value;
    setQuery(value);
    setSelected(findRate(value));
    setShowSuggestions(true);
  };

  return (
    <div className="fair-price-page" style={{ paddingBottom: 0 }}>
      <section className="fair-price-form-section">
        <form className="fair-price-form" onSubmit={(event) => event.preventDefault()} autoComplete="off">
          <div className="fair-price-field">
            <label htmlFor="fp-procedure" className="fair-price-label">
              Service name or CPT code
            </label>
            <input
              id="fp-procedure"
              type="text"
              className="fair-price-input"
              placeholder="e.g. office visit, MRI lumbar spine, 99213"
              value={query}
              onChange={handleQueryChange}
              onFocus={() => setShowSuggestions(true)}
              autoComplete="off"
            />
            {showSuggestions && suggestions.length > 0 && (
              <ul className="fair-price-suggestions">
                {suggestions.map((row) => (
                  <li key={row.cpt}>
                    <button type="button" className="fair-price-suggestion-btn" onClick={() => choose(row)}>
                      <span className="fp-suggestion-desc">{row.description}</span>
                      <span className="fp-suggestion-meta">CPT {row.cpt} · {row.category}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="fair-price-field">
            <label htmlFor="fp-amount" className="fair-price-label">
              Amount on your bill (optional)
            </label>
            <input
              id="fp-amount"
              type="text"
              inputMode="decimal"
              className="fair-price-input"
              placeholder="e.g. 350.00"
              value={billed}
              onChange={(event) => setBilled(event.target.value)}
            />
          </div>

          {noMatch ? (
            <p className="fair-price-error">
              We do not have that service. This lookup covers a limited set of common services, and
              lab tests are not included.
            </p>
          ) : null}
        </form>

        {selected ? (
          <div className="fair-price-result fp-lookup-result" role="status">
            <div className="fp-result-header">
              <div>
                <p className="fp-result-procedure">{selected.description}</p>
                <p className="fp-result-cpt">CPT {selected.cpt} · {selected.category}</p>
              </div>
            </div>

            <div className="fp-result-amounts">
              {selected.non_facility_rate !== null ? (
                <div className="fp-amount-block">
                  <span className="fp-amount-label">Doctor&rsquo;s office or clinic</span>
                  <span className="fp-amount-value fp-amount-medicare">{formatUsd(selected.non_facility_rate)}</span>
                </div>
              ) : null}
              {selected.facility_rate !== null ? (
                <div className="fp-amount-block">
                  <span className="fp-amount-label">Hospital or surgery center (doctor&rsquo;s fee only)</span>
                  <span className="fp-amount-value fp-amount-medicare">{formatUsd(selected.facility_rate)}</span>
                </div>
              ) : null}
            </div>

            {selected.non_facility_rate === null ? (
              <p className="fp-verdict-note">
                Medicare prices this service only for a hospital or other facility setting.
              </p>
            ) : null}
            {selected.facility_rate === null ? (
              <p className="fp-verdict-note">
                Medicare prices this service only for an office or freestanding setting.
              </p>
            ) : null}

            {amount ? (
              <p className="fp-ratio-label">
                The amount you entered, <strong>{formatUsd(amount)}</strong>, is{" "}
                {selected.non_facility_rate !== null ? (
                  <>
                    <strong>{timesLabel(amount, selected.non_facility_rate)}</strong> the office amount
                  </>
                ) : null}
                {selected.non_facility_rate !== null && selected.facility_rate !== null ? " and " : null}
                {selected.facility_rate !== null ? (
                  <>
                    <strong>{timesLabel(amount, selected.facility_rate)}</strong> the facility amount
                  </>
                ) : null}
                .
              </p>
            ) : null}

            <p className="fp-verdict-note">
              These are national amounts before Medicare adjusts them for your area. They are what
              Medicare pays the doctor or other professional. A hospital or surgery center bills its
              own facility charge separately, and that charge is not included here.
            </p>
            <p className="fp-disclaimer">
              Private insurers and self-pay patients are not charged Medicare rates. A bill above
              the Medicare amount is a reason to ask questions, not proof that the bill is wrong.
              Source: {ratesSource.name}, {ratesSource.release}.
            </p>
          </div>
        ) : null}
      </section>
    </div>
  );
}
