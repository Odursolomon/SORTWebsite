import { useEffect, useState } from 'react'
import { Flame, Menu, X } from 'lucide-react'
import { navLinks, site } from '../data/content'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/90 shadow-[0_1px_0_0_hsl(var(--border)),0_8px_30px_-12px_rgba(20,60,40,0.25)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-white shadow-sm">
            <Flame className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold text-forest-deep">
              {site.name}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {site.institution}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-forest"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#partner"
            className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-forest-deep hover:shadow-md"
          >
            Partner With Us
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-forest-deep lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-cream/95 px-4 pb-6 pt-3 backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/85 hover:bg-sand"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#partner"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-forest px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              Partner With Us
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
