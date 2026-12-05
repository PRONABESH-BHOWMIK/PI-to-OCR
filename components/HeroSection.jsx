import Link from 'next/link';

const facts = ['Free to use', 'No sign-up', 'Runs in your browser'];

// Small inline icon set so the bento cards stay self-contained.
function Icon({ children, className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-bottle">
      {/* Decorative dot-grid backdrop, low contrast on the deep green */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #FFFFFF 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      {/* Soft radial glow in the corner for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-32 h-[28rem] w-[28rem] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F2B705 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:py-24">
        {/* Left: headline + CTAs */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-marigold/40 bg-marigold/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-marigold">
            Proforma Invoice OCR
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-marigold opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-marigold" />
            </span>
            Live now
          </span>

          <h1 className="display mt-6 text-5xl text-white sm:text-6xl lg:text-7xl">
            Tools for the trade
            <br />
            finance <span className="text-marigold">desk</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
            Turn a scanned proforma invoice into clean, copy-ready item lines in
            minutes. Calculators, lookups and document checkers follow — built by
            a CDCS-certified practitioner.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/tools/proforma-invoice-ocr"
              className="rounded-md bg-marigold px-6 py-3 text-center font-semibold text-ink hover:bg-marigold-dark"
            >
              Open the PI OCR tool
            </Link>
            <Link
              href="/tools"
              className="rounded-md border-2 border-white/30 px-6 py-3 text-center font-semibold text-white hover:bg-white/10"
            >
              Browse all tools
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/70">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 10.5l4 4 8-9" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: metric bento grid (Dribbble-inspired) */}
        <div className="grid grid-cols-2 gap-4">
          {/* Large showcase card — spans both columns on large screens */}
          <div className="col-span-2 rounded-2xl bg-white p-5 shadow-[8px_8px_0_#F2B705] sm:p-6">
            <p className="text-sm font-semibold text-mute">On the proforma invoice</p>
            <div className="mt-3 overflow-hidden rounded-lg border border-line text-sm">
              <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-2 bg-paper px-3 py-2 font-semibold text-mute">
                <span>Description</span>
                <span>Qty</span>
                <span>Unit price</span>
              </div>
              <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-2 px-3 py-2.5 text-ink">
                <span>Cotton woven fabric</span>
                <span>5,000 yds</span>
                <span>USD 1.85</span>
              </div>
            </div>
            <p className="mt-5 text-sm font-semibold text-bottle">What you copy out</p>
            <pre
              className="reveal mt-2 whitespace-pre-wrap rounded-lg bg-bottle p-4 font-mono text-[13px] leading-relaxed text-white"
              style={{ animationDelay: '400ms' }}
            >{`1. COTTON WOVEN FABRIC,
QUANTITY : 5000 YDS, UNIT PRICE : USD 1.85/YDS,
H.S. CODE : 5208.39.00.`}</pre>
          </div>

          {/* Metric card: input formats */}
          <div className="rounded-2xl bg-paper p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-bottle text-marigold">
              <Icon>
                <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                <path d="M5 3h9l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                <path d="M9 13h6M9 17h4" />
              </Icon>
            </span>
            <div className="mt-4 text-2xl font-bold text-ink">3 formats</div>
            <p className="mt-1 text-sm text-mute">PDF, image or scan — English and Bangla OCR.</p>
          </div>

          {/* Metric card: no sign-up */}
          <div className="rounded-2xl bg-paper p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-bottle text-marigold">
              <Icon>
                <path d="M12 2 4 5v6c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V5l-8-3Z" />
                <path d="M9 12l2 2 4-4" />
              </Icon>
            </span>
            <div className="mt-4 text-2xl font-bold text-ink">0 sign-ups</div>
            <p className="mt-1 text-sm text-mute">Open a tool and use it. Free, with no account.</p>
          </div>

          {/* Metric card: in-browser */}
          <div className="col-span-2 rounded-2xl bg-paper p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-bottle text-marigold">
              <Icon>
                <rect x="3" y="4" width="18" height="14" rx="2" />
                <path d="M8 21h8M12 18v3" />
                <path d="M7 12l3-3 2 2 4-4" />
              </Icon>
            </span>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-ink">In-browser</span>
              <span className="text-sm font-semibold text-marigold">processing</span>
            </div>
            <p className="mt-1 text-sm text-mute">
              Documents are read on your device. Nothing is installed, nothing is stored here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
