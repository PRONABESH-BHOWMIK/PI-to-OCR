const points = [
  { title: 'Free, with no account', text: 'Open any public tool and start immediately. No sign-up walls or subscriptions.' },
  { title: 'Nothing saved on our servers', text: 'Documents are processed in your browser. Only what a tool explicitly needs is sent for extraction, and nothing is stored.' },
  { title: 'Runs in the browser', text: 'Zero local installation or IT setup required — works directly from your desk.' },
  { title: 'Minutes instead of retyping', text: 'Item names, quantities, prices and H.S. codes come out in a fixed format you can paste straight into your system.' },
];

export default function FeaturesSection() {
  return (
    <section className="border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ember-dark">Operational Principles</p>
          <h2 className="display mt-2 text-2xl text-ink sm:text-3xl">
            Made for people who handle trade documents every day
          </h2>
        </div>

        <dl className="mt-10 grid gap-5 sm:grid-cols-2">
          {points.map((p, index) => (
            <div key={p.title} className="rounded-xl border border-line bg-paper p-6 transition hover:border-ember-border">
              <dt className="flex items-center gap-3 text-base font-bold text-ink">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-ember-border bg-ember-soft font-mono text-xs font-semibold text-ember-dark">
                  0{index + 1}
                </span>
                {p.title}
              </dt>
              <dd className="mt-2.5 pl-10 text-sm leading-relaxed text-mute">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
