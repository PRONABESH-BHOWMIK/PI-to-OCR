function Icon({ children, className = 'h-6 w-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const points = [
  {
    title: 'Free, with no account',
    text: 'Open a tool and use it. There is no sign-up and no charge.',
    icon: (
      <>
        <path d="M12 2 4 5v6c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V5l-8-3Z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    title: 'Nothing saved on our servers',
    text: 'Documents are read in your browser. Only what a tool needs for item extraction is sent on for processing, and none of it is stored here.',
    icon: (
      <>
        <rect x="4" y="11" width="16" height="9" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        <path d="M12 15v2" />
      </>
    ),
  },
  {
    title: 'Runs in the browser',
    text: 'There is nothing to install. PDF rendering, OCR and the searchable-PDF build all happen on your device.',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 18v3" />
        <path d="M7 12l3-3 2 2 4-4" />
      </>
    ),
  },
  {
    title: 'Minutes instead of retyping',
    text: 'Item names, quantities, prices and H.S. codes come out in a fixed format you can paste straight into your system.',
    icon: (
      <>
        <path d="M14 3v4a1 1 0 0 0 1 1h4" />
        <path d="M5 3h9l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M9 13h6M9 17h4" />
      </>
    ),
  },
];

export default function FeaturesSection() {
  return (
    <section className="border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="display text-4xl text-ink sm:text-5xl">
            Made for people who handle trade documents every day
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-line bg-paper p-6 transition-colors hover:border-bottle/40 hover:bg-white"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-bottle text-marigold">
                <Icon>{p.icon}</Icon>
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
