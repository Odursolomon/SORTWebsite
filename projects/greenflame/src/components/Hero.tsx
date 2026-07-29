import { ArrowDown, ArrowRight, Flame, Leaf, Recycle, Building2 } from 'lucide-react'
import { heroBadges, heroFlow, site } from '../data/content'

const flowIcons = [Recycle, Flame, Leaf, Building2]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cream pt-16">
      {/* soft background shapes */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(95 30% 78% / 0.7), transparent 65%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-[26rem] w-[26rem] rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(42 80% 70% / 0.5), transparent 65%)' }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-forest">
            <span className="h-1.5 w-1.5 rounded-full bg-flame" />
            {site.institution} · A project powered by {site.poweredBy}.
          </p>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-forest-deep sm:text-5xl lg:text-6xl">
            {site.name}
          </h1>

          <p className="mt-4 font-display text-xl font-medium italic text-forest sm:text-2xl">
            {site.tagline}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {site.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {heroBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-forest/15 bg-white px-3.5 py-1.5 text-xs font-medium text-forest shadow-sm"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#solution"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-forest-deep hover:shadow-lg"
            >
              Explore the Initiative
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#pillars"
              className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-white px-6 py-3 text-sm font-semibold text-forest transition-all hover:border-forest/50 hover:shadow-md"
            >
              View Project Components
            </a>
            <a
              href="#updates"
              className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-white px-6 py-3 text-sm font-semibold text-forest transition-all hover:border-forest/50 hover:shadow-md"
            >
              Follow Project Updates
            </a>
            <a
              href="#partner"
              className="inline-flex items-center gap-2 rounded-full bg-flame px-6 py-3 text-sm font-semibold text-forest-deep shadow-md transition-all hover:brightness-95 hover:shadow-lg"
            >
              Partner With Us
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* abstract process visual: biomass → briquettes → clean energy → cleaner city */}
        <div className="relative">
          <div className="rounded-3xl border border-border bg-white/80 p-6 shadow-[0_24px_60px_-24px_rgba(20,60,40,0.35)] backdrop-blur-sm sm:p-8">
            <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              The Green Flame model
            </p>
            <div className="flex flex-col gap-4">
              {heroFlow.map((item, i) => {
                const Icon = flowIcons[i]
                return (
                  <div key={item.step} className="flex items-stretch gap-4">
                    <div className="flex flex-col items-center">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ${
                          i === 3 ? 'bg-flame text-forest-deep' : 'bg-forest text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      {i < heroFlow.length - 1 && (
                        <span className="mt-1 w-px flex-1 bg-gradient-to-b from-forest/40 to-forest/10" />
                      )}
                    </div>
                    <div className={`${i < heroFlow.length - 1 ? 'pb-5' : ''} pt-1.5`}>
                      <p className="font-display text-lg font-semibold text-forest-deep">
                        {item.step}
                      </p>
                      <p className="text-sm text-muted-foreground">{item.note}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-border bg-white px-5 py-3.5 shadow-lg sm:block">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              Pilot location
            </p>
            <p className="font-display text-base font-semibold text-forest-deep">
              Arua City, Uganda
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
