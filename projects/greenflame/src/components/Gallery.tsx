import { ImageIcon } from 'lucide-react'
import Section from './Section'
import { gallery } from '../data/content'

export default function Gallery() {
  return (
    <Section
      id="stories"
      eyebrow="From the field"
      title="Field Stories and Photo Updates"
      intro="Photos and short field stories from project mobilization, biomass characterization, kiln setup, equipment commissioning, youth training, briquette production, community engagement, app development, and dissemination activities will be added as implementation progresses."
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {gallery.map((label) => (
          <figure
            key={label}
            className="group relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-forest/10 via-white to-flame/10 p-4 text-center transition-shadow hover:shadow-md"
          >
            <ImageIcon className="mb-3 h-8 w-8 text-forest/30 transition-transform group-hover:scale-110" />
            <figcaption className="font-display text-sm font-semibold text-forest-deep">
              {label}
            </figcaption>
            <span className="mt-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Photo update coming soon
            </span>
          </figure>
        ))}
      </div>
    </Section>
  )
}
