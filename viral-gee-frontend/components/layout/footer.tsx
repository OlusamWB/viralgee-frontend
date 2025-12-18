import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-16">
      <div className="container-page py-10 grid gap-10 md:grid-cols-5 text-sm">
        {/* Brand */}
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-brand flex items-center justify-center text-white text-sm font-bold">
              V
            </div>
            <span className="font-semibold text-base text-ink">
              Viral Gee
            </span>
          </div>
          <p className="text-xs text-muted max-w-xs">
            AI-native content engine that helps creators and teams generate
            viral ideas, rewrite posts, and track trends in one place.
          </p>
        </div>

        {/* Product */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-ink uppercase tracking-wide">
            Product
          </h4>
          <ul className="space-y-1 text-xs text-muted">
            <li>Viral idea generator</li>
            <li>Post rewriter</li>
            <li>Trends feed</li>
            <li>Hooks generator</li>
          </ul>
        </div>

        {/* Company */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-ink uppercase tracking-wide">
            Company
          </h4>
          <ul className="space-y-1 text-xs text-muted">
            <li>About</li>
            <li>Changelog</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* Legal */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-ink uppercase tracking-wide">
            Legal
          </h4>
          <ul className="space-y-1 text-xs text-muted">
            <li>Terms</li>
            <li>Privacy</li>
            <li>Cookies</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/80">
        <div className="container-page py-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-[11px] text-muted">
          <p>© {new Date().getFullYear()} Viral Gee. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-ink">
              X
            </Link>
            <Link href="#" className="hover:text-ink">
              Instagram
            </Link>
            <Link href="#" className="hover:text-ink">
              TikTok
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
