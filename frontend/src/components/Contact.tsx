import { profile } from '../data/profile'
import { MailIcon, SocialIcon } from './Icons'
import { Section } from './ui'

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center shadow-sm sm:p-12 dark:border-stone-800 dark:bg-stone-900/50">
        <h3 className="text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
          Let's work together
        </h3>
        <p className="mx-auto mt-3 max-w-md text-stone-600 dark:text-stone-400">
          I'm open to internships, full-time roles and interesting projects. The fastest way to reach me is email.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 dark:text-stone-950"
        >
          <MailIcon width={18} height={18} />
          {profile.email}
        </a>
        <ul className="mt-6 flex items-center justify-center gap-2">
          {profile.socials
            .filter((s) => !s.href.startsWith('mailto:'))
            .map((s) => {
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm text-stone-600 transition-colors hover:text-accent dark:text-stone-400"
                  >
                    <SocialIcon name={s.icon} width={18} height={18} />
                    {s.label}
                  </a>
                </li>
              )
            })}
        </ul>
      </div>
    </Section>
  )
}
