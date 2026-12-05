import Link from 'next/link';

const link = 'text-white/75 hover:text-ember-tint underline-offset-4 hover:underline transition-colors';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-petrol to-petrol-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-6 rounded-xl border border-white/15 bg-white/[0.06] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ember-tint">Custom Workflow</p>
            <h2 className="display mt-2 max-w-xl text-2xl text-white sm:text-3xl">
              Missing a tool you need on the desk?
            </h2>
          </div>
          <Link
            href="/contact"
            className="w-fit shrink-0 rounded-lg bg-ember-tint px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:bg-white"
          >
            Request a tool
          </Link>
        </div>

        <div className="grid gap-10 pt-10 sm:grid-cols-3">
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ember-tint">Tools</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/tools/proforma-invoice-ocr" className={link}>Proforma Invoice OCR</Link></li>
              <li><Link href="/tools/hs-code-finder" className={link}>HS Code Finder</Link></li>
              <li><Link href="/tools/cost-calculator" className={link}>Cost Calculator</Link></li>
              <li><Link href="/tools" className={link}>All tools</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ember-tint">Site</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className={link}>About</Link></li>
              <li><Link href="/contact" className={link}>Contact</Link></li>
              <li><Link href="/tools/client-data-check" className={link}>Client Data Check</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ember-tint">Get in touch</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="tel:+8801614244131" className={link}>+880 1614244131</a></li>
              <li><a href="mailto:pbsbd@yahoo.com" className={link}>pbsbd@yahoo.com</a></li>
              <li><a href="https://www.linkedin.com/in/pronabesh-bhowmik" target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-white/15 pt-6 text-sm text-white/65">
          &copy; {new Date().getFullYear()} Trade Finance Tools. Developed by Pronabesh Bhowmik, CDCS.
        </p>
      </div>
    </footer>
  );
}
