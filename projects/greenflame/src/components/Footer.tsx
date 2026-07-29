import { Flame } from 'lucide-react'
import { footer, navLinks, site } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-flame text-forest-deep">
                <Flame className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-semibold">{site.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Scaling Biomass Waste-to-Energy Briquette Technology for Sustainable Urban Sanitation
              in Arua City.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-flame">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/75 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#partner" className="text-sm text-white/75 transition-colors hover:text-white">
                  Partner
                </a>
              </li>
              <li>
                <a href="#stories" className="text-sm text-white/75 transition-colors hover:text-white">
                  Field Stories
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-flame">
              Institution
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>{site.institution}</li>
              <li>
                A project powered by{' '}
                <a
                  href={site.poweredByUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-white hover:underline"
                >
                  {site.poweredBy}
                </a>{' '}
                · www.sort.co.ug
              </li>
              <li>{site.website}</li>
              <li>
                <a href={`mailto:${site.contactEmail}`} className="hover:text-white hover:underline">
                  {site.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-white/55">{footer.note}</p>
          <p className="mt-4 text-xs text-white/45">
            © {new Date().getFullYear()} {site.name} · {site.institution}
          </p>
        </div>
      </div>
    </footer>
  )
}
