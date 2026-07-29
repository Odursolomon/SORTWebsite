import { Camera } from 'lucide-react'
import Section from './Section'
import { activities } from '../data/content'
import type { ActivityStatus } from '../data/content'

const statusStyles: Record<ActivityStatus, string> = {
  Planned: 'border-forest/25 bg-forest/5 text-forest',
  'In progress': 'border-flame/50 bg-flame/15 text-forest-deep',
  'Updating soon': 'border-border bg-muted text-muted-foreground',
  Completed: 'border-forest bg-forest text-white',
}

export default function Activities() {
  return (
    <Section
      id="updates"
      eyebrow="Milestones"
      title="Project Activities and Updates"
      intro="Green Flame activities will be implemented progressively. This section will be updated with selected field photos, implementation milestones, training activities, equipment updates, production demonstrations, stakeholder engagements, and dissemination outputs."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {activities.map((activity) => (
          <article
            key={activity.title}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex h-28 items-center justify-center bg-gradient-to-br from-forest/15 via-sand to-flame/15">
              <Camera className="h-7 w-7 text-forest/40" />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-base font-semibold text-forest-deep">
                {activity.title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {activity.text}
              </p>
              <span
                className={`mt-4 inline-flex w-fit rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${statusStyles[activity.status]}`}
              >
                {activity.status}
              </span>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
