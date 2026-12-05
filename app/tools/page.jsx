import ToolsGrid from '@/components/ToolsGrid';

export const metadata = {
  title: 'All Tools',
  description: 'Browse free trade finance tools: proforma invoice OCR today, with OCR, calculators, generators and lookups coming soon.',
  alternates: { canonical: '/tools' },
};

export default function ToolsPage() {
  return (
    <>
      <section
        className="border-b border-line text-ink"
        style={{ background: 'linear-gradient(135deg, #ECF8F9 0%, #D4F0F3 54%, #BAE4EB 100%)' }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ember-dark">Workspace</p>
          <h1 className="display text-4xl text-ink sm:text-5xl">All tools</h1>
          <p className="mt-4 max-w-2xl text-lg text-mute">Filter by the kind of work. Live tools open right away, and the rest are listed so you can see what is coming.</p>
        </div>
      </section>
      <ToolsGrid filterable />
    </>
  );
}
