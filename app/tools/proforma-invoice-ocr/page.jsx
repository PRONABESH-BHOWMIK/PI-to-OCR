import Link from 'next/link';
import ToolFrame from '@/components/ToolFrame';

export const metadata = {
  title: 'Proforma Invoice OCR Extractor',
  description: 'Upload a proforma invoice (PDF or image, English or Bangla) and get a searchable PDF plus copy-ready item lines, beneficiary and PI number.',
  alternates: { canonical: '/tools/proforma-invoice-ocr' },
};

const features = ['Browser-based OCR', 'No sign-up', 'Searchable PDF'];

export default function ProformaInvoiceOcrPage() {
  return (
    <>
      <section
        className="border-b border-line text-ink"
        style={{ background: 'linear-gradient(135deg, #ECF8F9 0%, #D4F0F3 54%, #BAE4EB 100%)' }}
      >
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-mute">
            <Link href="/tools" className="font-medium hover:text-petrol hover:underline">Tools</Link>
            <span aria-hidden="true">/</span>
            <span>Document processing</span>
          </nav>
          <div className="flex items-center justify-between gap-8">
            <div className="max-w-3xl">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ember-dark">Document processing · English + Bangla</p>
              <h1 className="display text-4xl text-ink sm:text-5xl">Proforma Invoice OCR</h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mute">
                Turn a scanned proforma invoice into a searchable PDF and clean, copy-ready item lines—without installing anything.
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-1.5">
                    <svg className="h-4 w-4 text-ember-dark" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 10.5 4 4 8-9" /></svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="no-print hidden h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-white/90 bg-white/75 text-petrol shadow-lg shadow-petrol/10 backdrop-blur lg:flex" aria-hidden="true">
              <svg className="h-12 w-12 text-petrol" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M22 8h26l12 12v48H22z" /><path d="M48 8v14h12M31 35h20M31 44h20M31 53h13" />
                <circle cx="55" cy="55" r="12" fill="#F59E0B" stroke="#0B3B31" /><path d="m64 65 8 8" />
              </svg>
            </div>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="overflow-hidden rounded-xl">
          <ToolFrame src="/pi-ocr.html" title="Proforma Invoice OCR Extractor" />
        </div>
      </div>
    </>
  );
}
