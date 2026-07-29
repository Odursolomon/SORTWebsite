import Section from './Section'
import { collaborators, team } from '../data/content'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function Team() {
  return (
    <Section
      id="team"
      eyebrow="Technical and implementation team"
      title="Project Team"
      intro="A multidisciplinary Muni University team combining public health, agricultural engineering, mechanization, forestry, and crop science."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((member, i) => (
          <article
            key={member.name}
            className={`rounded-2xl border border-border bg-white p-7 shadow-sm transition-shadow hover:shadow-md ${
              i < 2 ? 'lg:col-span-1 border-forest/20' : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest font-display text-lg font-semibold text-white">
                {initials(member.name)}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-forest-deep">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-flame">
                  {member.role}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium text-forest">{member.position}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{member.focus}</p>
          </article>
        ))}

        <article className="rounded-2xl border border-dashed border-forest/30 bg-forest/[0.04] p-7">
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-forest">
            Collaborating stakeholders
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{collaborators}</p>
        </article>
      </div>
    </Section>
  )
}
