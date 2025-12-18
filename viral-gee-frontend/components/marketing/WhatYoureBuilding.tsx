const items = [
  {
    title: "Solo creators",
    description:
      "Turn your ideas, drafts and half-written notes into scroll-stopping content in minutes.",
    bullets: [
      "Daily viral-ready ideas",
      "Hooks that fit your voice",
      "Platform-specific captions",
    ],
  },
  {
    title: "Agencies & teams",
    description:
      "Keep a consistent posting engine across multiple clients and platforms.",
    bullets: [
      "Shared workspaces",
      "Reusable content templates",
      "One-click repurposing",
    ],
  },
  {
    title: "Automations & workflows",
    description:
      "Plug Viral Gee into your existing tools, schedulers, and zaps.",
    bullets: [
      "API-first design",
      "Webhook triggers",
      "Ready for internal tools",
    ],
  },
];

export default function WhatYoureBuilding() {
  return (
    <section id="use-cases" className="section bg-surface">
      <div className="container-page space-y-8">
        <div className="flex flex-col gap-2">
          <p className="text-[11px] font-semibold text-brand uppercase tracking-wide">
            What are you building?
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Built for creators, teams, and internal tools.
          </h2>
          <p className="text-sm text-muted max-w-xl">
            Viral Gee adapts to how you work — whether you post solo, manage
            multiple client accounts, or wire us into your existing stack.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-bg/60 p-5 shadow-soft flex flex-col justify-between"
            >
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="text-xs text-muted">{item.description}</p>
              </div>
              <ul className="mt-4 space-y-1.5 text-[11px] text-muted">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
