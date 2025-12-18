const pillars = [
  {
    title: "Reliable",
    description:
      "Deterministic prompts, opinionated defaults, and outputs you can actually post.",
  },
  {
    title: "Simple",
    description:
      "Search bar, a few choices, and clean outputs. No noisy dashboards or clutter.",
  },
  {
    title: "AI-native",
    description:
      "Built around modern LLMs from day one, not bolted onto an old product.",
  },
];

export default function Production() {
  return (
    <section id="pricing" className="section bg-surface">
      <div className="container-page space-y-8">
        <div className="flex flex-col gap-2">
          <p className="text-[11px] font-semibold text-brand uppercase tracking-wide">
            Built for production use
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Not just “AI demos” — a durable content engine.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-border bg-bg/70 p-5"
            >
              <h3 className="text-sm font-semibold text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs text-muted">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
