import Link from 'next/link';

export const metadata = {
  title: 'Cost Calculator',
  description: 'Trade finance cost calculators, including LC issue margin, commission, VAT and related bank charges in BDT.',
  alternates: { canonical: '/tools/cost-calculator' },
};

export default function CostCalculatorPage() {
  return (
    <>
      <section
        className="border-b border-line text-ink"
        style={{ background: 'linear-gradient(135deg, #ECF8F9 0%, #D4F0F3 54%, #BAE4EB 100%)' }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-mute">
            <Link href="/tools" className="font-medium hover:text-petrol hover:underline">Tools</Link>
            <span aria-hidden="true">/</span>
            <span>Cost Calculator</span>
          </nav>
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ember-dark">Trade finance calculators</p>
          <h1 className="display text-4xl text-ink sm:text-5xl">Cost Calculator</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mute">
            Calculate bank charges and trade finance costs from one place. Choose a calculator below to begin.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14" aria-labelledby="available-calculators">
        <h2 id="available-calculators" className="text-xl font-semibold text-ink">Available calculators</h2>
        <Link
          href="/tools/lc-cost-calculator"
          className="group mt-5 flex flex-col gap-6 rounded-xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-petrol/35 hover:shadow-md sm:p-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-petrol-soft px-3 py-1 text-xs font-semibold text-petrol">
              <span className="h-2 w-2 rounded-full bg-ember" />
              Live now
            </span>
            <h3 className="display mt-4 text-2xl text-ink transition-colors group-hover:text-petrol sm:text-3xl">LC Issue Cost Calculator</h3>
            <p className="mt-2.5 max-w-xl text-mute">
              Estimate LC margin, issuance commission, VAT, confirmation and other issue charges in BDT.
            </p>
          </div>
          <span className="w-fit shrink-0 rounded-lg bg-petrol px-5 py-2.5 text-sm font-semibold text-white transition group-hover:bg-petrol-dark">Open calculator →</span>
        </Link>
        <p className="mt-6 text-sm text-mute">More cost calculators will be added here as they become available.</p>
      </section>
    </>
  );
}
