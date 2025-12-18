export default function Hero() {
  return (
    <section className="section hero-glow">
      <div className="container-page grid gap-10 lg:grid-cols-2 items-center">
        {/* Left column */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-[11px] text-muted border border-border shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            <span>Join 10,000+ creators using AI for content</span>
          </div>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
            Viral content ideas
            <br />
            that{" "}
            <span className="text-brand">actually match your profile.</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-muted max-w-xl">
            Paste your profile, pick your platforms, and let Viral Gee turn your
            content into a repeatable growth system — ideas, rewrites, and
            trends included.
          </p>

          {/* Search bar */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 rounded-full bg-surface border border-border shadow-soft px-4 py-3 flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-wide text-muted">
                Profile
              </span>
              <input
                placeholder="paste your profile link"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </div>

            <button className="rounded-full bg-brand px-5 py-3 text-sm font-medium text-white shadow-soft hover:opacity-90 transition">
              Get viral ideas
            </button>
          </div>

          <p className="mt-3 text-[11px] text-muted">
            Works with TikTok, Instagram, X, YouTube & LinkedIn.
          </p>
        </div>

        {/* Right column: code preview */}
        <div className="bg-ink text-white/90 rounded-2xl border border-white/10 shadow-soft p-5 text-xs sm:text-sm font-mono">
          <div className="flex items-center gap-1 mb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            <span className="ml-2 text-[10px] text-white/60">
              POST /v1/ideas
            </span>
          </div>

          <p className="text-white/60">{'// Request'}</p>
          <pre className="mt-2 whitespace-pre-wrap">
            {`{
  "profileUrl": "https://tiktok.com/@yourhandle",
  "niche": "creator economy",
  "platforms": ["tiktok", "instagram"],
  "goal": "growth"
}`}
          </pre>

          <p className="mt-4 text-white/60">{'// Response'}</p>
          <pre className="mt-2 whitespace-pre-wrap">
            {`{
  "ideas": [
    "Hook: The 3 creator mistakes that cost me 10K followers...",
    "Hook: I tried posting daily for 30 days. Here’s what actually happened...",
    "Hook: If I had to start from 0 again, I’d do this..."
  ]
}`}
          </pre>
        </div>
      </div>
    </section>
  );
}
