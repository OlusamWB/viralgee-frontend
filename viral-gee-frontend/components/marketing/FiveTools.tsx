const features = [
  {
    title: "Viral idea generator",
    description:
      "Drop your profile link or niche and get ideas tuned to your audience and platform.",
  },
  {
    title: "Post rewriter",
    description:
      "Paste an existing post and adapt it to TikTok, IG, X, or LinkedIn in one click.",
  },
  {
    title: "Trends feed",
    description:
      "See what works right now across platforms, with ideas tied to each trend.",
  },
  {
    title: "Hooks & openings",
    description:
      "Generate hooks that stop the scroll, matched to your niche and tone.",
  },
  {
    title: "Ready-to-schedule output",
    description:
      "Copy straight into your scheduler or CMS with platform formatting.",
  },
];

export default function FiveTools() {
  return (
    <section id="platform" className="section">
      <div className="container-page space-y-8">
        <div className="flex flex-col gap-2">
          <p className="text-[11px] font-semibold text-brand uppercase tracking-wide">
            One place instead of five tools
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Stop duct-taping idea docs, AI chats, and schedulers.
          </h2>
          <p className="text-sm text-muted max-w-xl">
            Viral Gee puts ideas, rewrites, hooks, and trends in a single
            interface so you can move from “what do I post?” to “it’s already
            scheduled.”
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5 text-sm">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-border bg-surface p-4 flex flex-col justify-between"
            >
              <h3 className="text-xs font-semibold text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-[11px] text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
