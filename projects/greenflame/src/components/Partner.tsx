import { useState } from 'react'
import type { FormEvent } from 'react'
import { CheckCircle2, Globe, Mail } from 'lucide-react'
import Section from './Section'
import { partner, site } from '../data/content'

const inputClasses =
  'w-full rounded-xl border border-input bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20'

export default function Partner() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(
      `Green Flame partnership inquiry — ${data.get('interest') || 'General'}`
    )
    const body = encodeURIComponent(
      [
        `Name: ${data.get('name')}`,
        `Organization: ${data.get('organization')}`,
        `Phone: ${data.get('phone')}`,
        `Email: ${data.get('email')}`,
        `Area of interest: ${data.get('interest')}`,
        '',
        data.get('message') ?? '',
      ].join('\n')
    )
    window.location.href = `mailto:${site.contactEmail}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <Section id="partner" eyebrow="Get involved" title={partner.title} intro={partner.intro}>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
            Partnership pathways
          </h3>
          <ul className="mt-5 space-y-3">
            {partner.pathways.map((pathway) => (
              <li key={pathway} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-flame" />
                <span className="text-sm font-medium text-forest-deep sm:text-base">{pathway}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-forest-deep">Prefer to reach us directly?</p>
            <div className="mt-3 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-forest" />
                <a href={`mailto:${site.contactEmail}`} className="font-medium text-forest hover:underline">
                  {site.contactEmail}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-forest" />
                <a
                  href={site.poweredByUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-forest hover:underline"
                >
                  www.sort.co.ug
                </a>
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-border bg-white p-6 shadow-[0_24px_60px_-30px_rgba(20,60,40,0.35)] sm:p-8"
        >
          {submitted ? (
            <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-12 w-12 text-forest" />
              <h3 className="mt-5 font-display text-2xl font-semibold text-forest-deep">
                Thank you for your interest
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Your email draft has been prepared. You can also reach the team any time at{' '}
                <a href={`mailto:${site.contactEmail}`} className="font-medium text-forest hover:underline">
                  {site.contactEmail}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-semibold text-forest hover:underline"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-forest-deep">
                  Name
                </label>
                <input id="name" name="name" required className={inputClasses} placeholder="Your full name" />
              </div>
              <div>
                <label htmlFor="organization" className="mb-1.5 block text-sm font-medium text-forest-deep">
                  Organization
                </label>
                <input id="organization" name="organization" className={inputClasses} placeholder="Organization or group" />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-forest-deep">
                  Phone
                </label>
                <input id="phone" name="phone" type="tel" className={inputClasses} placeholder="+256 ..." />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-forest-deep">
                  Email
                </label>
                <input id="email" name="email" type="email" required className={inputClasses} placeholder="you@example.org" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="interest" className="mb-1.5 block text-sm font-medium text-forest-deep">
                  Area of interest
                </label>
                <select id="interest" name="interest" required defaultValue="" className={inputClasses}>
                  <option value="" disabled>
                    Select an area of interest
                  </option>
                  {partner.interestOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-forest-deep">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={inputClasses}
                  placeholder="Tell us how you would like to collaborate with Green Flame."
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-forest-deep hover:shadow-lg"
                >
                  Submit Partnership Inquiry
                </button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Submitting opens a pre-addressed email to {site.contactEmail}.
                </p>
              </div>
            </div>
          )}
        </form>
      </div>
    </Section>
  )
}
