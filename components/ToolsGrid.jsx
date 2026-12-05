"use client";
import { useState } from 'react';
import Link from 'next/link';

// To add a tool, add one object to this array. status: 'live' (needs an href) or 'coming'.
const tools = [
  { name: 'Proforma Invoice OCR', description: 'Read proforma invoices in English or Bangla into a searchable PDF and copy-ready item lines.', category: 'Document processing', status: 'live', href: '/tools/proforma-invoice-ocr' },
  { name: 'Insurance OCR', description: 'Pull the key fields out of insurance certificates and policies.', category: 'Document processing', status: 'coming' },
  { name: 'Credit report analysis', description: 'Summarize credit reports and flag the points a reviewer should check.', category: 'Document processing', status: 'coming' },
  { name: 'Bill of Lading Checker', description: 'Check bills of lading for discrepancies before presentation.', category: 'Document processing', status: 'coming' },
  { name: 'LC Draft Generator', description: 'Draft Letter of Credit text with proper SWIFT formatting.', category: 'Generators', status: 'coming' },
  { name: 'AutoMailer', description: 'Send routine trade finance emails from saved templates.', category: 'Automation', status: 'coming' },
  { name: 'PII entry helper', description: 'Speed up entering customer identity details from source documents.', category: 'Automation', status: 'coming' },
  { name: 'HS Code Finder', description: 'Look up any HS code and see its 2026-27 tariff details.', category: 'Lookup', status: 'live', href: '/tools/hs-code-finder' },
  { name: 'Client Data Check', description: 'Check and update the required documents of each import client by financial year, with automatic expiry reminders.', category: 'Lookup', status: 'live', href: '/tools/client-data-check' },
  { name: 'Bank SWIFT/BIC Code Finder', description: "Look up a bank's SWIFT/BIC code by name, city or country.", category: 'Lookup', status: 'coming' },
  { name: 'INCOTERMS Calculator', description: 'Work out costs and responsibilities under INCOTERMS 2020.', category: 'Calculators', status: 'coming' },
  { name: 'Cost Calculator', description: 'Calculate bank charges and trade finance costs from one place.', category: 'Calculators', status: 'live', href: '/tools/cost-calculator', subtools: ['LC Issue Cost Calculator'] },
];

export default function ToolsGrid({ filterable = false }) {
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(tools.map((t) => t.category))];
  const shown = tools.filter((t) => category === 'All' || t.category === category);
  const liveToolCount = tools.filter((t) => t.status === 'live').length;
  const live = shown.filter((t) => t.status === 'live');
  const coming = shown.filter((t) => t.status !== 'live');

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
      {!filterable && (
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ember-dark">Available Suite</p>
            <h2 className="display mt-2 text-2xl text-ink sm:text-3xl">Trade finance tools</h2>
            <p className="mt-2 text-base text-mute">
              {liveToolCount} {liveToolCount === 1 ? 'tool is' : 'tools are'} live. Additional utilities ship as each workflow is validated.
            </p>
          </div>
          <Link href="/tools" className="w-fit text-sm font-semibold text-petrol hover:underline">
            Browse all tools →
          </Link>
        </div>
      )}

      {filterable && (
        <div className="mb-8 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
                category === c
                  ? 'border-petrol bg-petrol text-white shadow-sm'
                  : 'border-line bg-white text-mute hover:border-petrol/40 hover:text-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {live.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          {live.map((t) => (
            <Link
              key={t.name}
              href={t.href}
              className="group flex flex-col justify-between gap-6 rounded-xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-petrol/35 hover:shadow-md sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-petrol-soft px-3 py-1 text-xs font-semibold text-petrol">
                    <span className="h-2 w-2 rounded-full bg-ember" />
                    Live now
                  </span>
                  <span className="font-mono text-xs font-medium text-mute">{t.category}</span>
                </div>
                <h3 className="display mt-5 text-2xl text-ink transition-colors group-hover:text-petrol sm:text-3xl">{t.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mute sm:text-[15px]">{t.description}</p>
                {t.subtools && (
                  <div className="mt-5 rounded-lg border border-petrol-border/70 bg-paper px-4 py-3">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ember-dark">
                      Included calculator
                    </p>
                    <ul className="mt-1.5 space-y-1">
                      {t.subtools.map((subtool) => (
                        <li key={subtool} className="flex items-center gap-2 text-sm font-semibold text-ink">
                          <span className="text-ember-dark" aria-hidden="true">↳</span>
                          {subtool}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-line pt-4">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-petrol px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-petrol-dark">
                  Open tool
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {coming.length > 0 && (
        <div className={live.length > 0 ? 'mt-14' : ''}>
          <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
            <h3 className="display text-lg text-ink">Roadmap · Coming next</h3>
            <span className="font-mono text-xs font-semibold text-petrol">{coming.length} planned</span>
          </div>
          <ul className="mt-4 grid gap-3.5 md:grid-cols-2">
            {coming.map((t) => (
              <li
                key={t.name}
                className="flex items-start justify-between gap-4 rounded-xl border border-line bg-white p-4 shadow-sm transition hover:border-petrol-border"
              >
                <div>
                  <h4 className="font-semibold text-ink">{t.name}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-mute">{t.description}</p>
                </div>
                <span className="shrink-0 rounded-full border border-petrol-border bg-petrol-soft px-2.5 py-0.5 text-xs font-semibold text-petrol">
                  {t.category}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
