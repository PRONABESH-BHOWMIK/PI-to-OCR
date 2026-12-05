import Link from 'next/link';

const facts = ['Free to use', 'No sign-up required', 'Runs in your browser'];

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden border-b border-line text-ink"
      style={{
        background: 'linear-gradient(135deg, #ECF8F9 0%, #D4F0F3 54%, #BAE4EB 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 25%, rgba(255,255,255,0.72), transparent 46%), radial-gradient(circle at 80% 18%, rgba(245, 158, 11, 0.12), transparent 45%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.12fr_1fr] lg:items-center lg:py-20">
        <div>
          <p className="reveal inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/65 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-ember" />
            Trade Finance Desk · CDCS Practitioner Built
          </p>

          <h1
            className="reveal display mt-4 text-4xl text-ink sm:text-5xl lg:text-[3.35rem]"
            style={{ animationDelay: '70ms' }}
          >
            Tools for the trade finance desk
          </h1>
          <p
            className="reveal mt-5 max-w-lg text-base leading-relaxed text-mute sm:text-lg"
            style={{ animationDelay: '140ms' }}
          >
            Turn a scanned proforma invoice into clean, copy-ready item lines in seconds. Calculators, HS tariff lookups, and client document checkers built for global trade operations.
          </p>

          <div
            className="reveal mt-8 flex flex-wrap items-center gap-2.5"
            style={{ animationDelay: '210ms' }}
          >
            <Link
              href="/tools/proforma-invoice-ocr"
              className="whitespace-nowrap rounded-lg bg-petrol px-5 py-3 text-sm font-semibold text-white shadow-md shadow-petrol/15 transition hover:bg-petrol-dark"
            >
              Open PI OCR Tool →
            </Link>
            <Link
              href="/tools/hs-code-finder"
              className="whitespace-nowrap rounded-lg border border-white/80 bg-white/75 px-4 py-3 text-sm font-semibold text-ink shadow-sm backdrop-blur-sm transition hover:bg-white"
            >
              HS Code Finder
            </Link>
            <Link
              href="/tools/cost-calculator"
              className="whitespace-nowrap rounded-lg border border-white/80 bg-white/75 px-4 py-3 text-sm font-semibold text-ink shadow-sm backdrop-blur-sm transition hover:bg-white"
            >
              Cost Calculator
            </Link>
            <Link
              href="/tools"
              className="whitespace-nowrap px-2.5 py-2.5 text-sm font-semibold text-petrol transition hover:text-petrol-dark hover:underline"
            >
              All tools →
            </Link>
          </div>

          <ul
            className="reveal mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-petrol/15 pt-6 text-sm font-medium text-ink"
            style={{ animationDelay: '280ms' }}
          >
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <svg className="h-4 w-4 text-ember-dark" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 10.5l4 4 8-9" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="reveal rounded-2xl border border-white/90 bg-white/80 p-5 text-ink shadow-xl shadow-petrol/10 backdrop-blur-md sm:p-6"
          style={{ animationDelay: '160ms' }}
          aria-label="Example of an extracted item line"
        >
          <div className="flex items-center justify-between gap-3 pb-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-mute">
              Source Proforma Invoice
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ember-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ember-dark">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" />
              Scanning Sample
            </span>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-line bg-white text-sm">
            {/* Live OCR scan beam */}
            <div
              aria-hidden="true"
              className="animate-ocr-scan pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-ember to-transparent"
            />
            <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-2 border-b border-line bg-paper px-3.5 py-2 text-xs font-semibold text-mute">
              <span>Description</span><span>Qty</span><span>Unit price</span>
            </div>
            <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-2 px-3.5 py-3 text-ink">
              <span className="font-medium">Cotton woven fabric</span>
              <span>5,000 yds</span>
              <span className="font-mono text-[13px] tabular-nums">USD 1.85</span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-petrol">
              Formatted Output
            </p>
            <span className="text-xs font-medium text-mute">Ready to paste</span>
          </div>
          <pre
            className="reveal mt-2 whitespace-pre-wrap rounded-xl bg-gradient-to-br from-petrol-dark to-petrol p-4 font-mono text-[13px] leading-relaxed text-amber-50"
            style={{ animationDelay: '340ms' }}
          >{`1. COTTON WOVEN FABRIC,
QUANTITY : 5000 YDS, UNIT PRICE : USD 1.85/YDS,
H.S. CODE : 5208.39.00.`}</pre>
        </div>
      </div>
    </section>
  );
}
