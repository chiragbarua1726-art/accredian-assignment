import { footerLinks, socialLinks } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/14 bg-[#27456f]">
      <div className="section-shell grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <a href="#top" className="inline-flex flex-col">
            <span className="font-display text-3xl font-semibold tracking-tight text-white">accredian</span>
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-200">enterprise</span>
          </a>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-100/75">
            Responsive Next.js recreation inspired by the Accredian Enterprise website, built with reusable components,
            anchor-based section navigation, and a mock lead capture API.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/14 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-50 transition hover:border-white/24 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-100">{group.title}</h3>
              <div className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <a key={link.label} href={link.href} className="block text-sm leading-6 text-slate-100/85 hover:text-white">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
