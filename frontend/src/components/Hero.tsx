import { profile } from '../data/profile'
import { ExternalLinkIcon, MapPinIcon, SocialIcon } from './Icons'
import { Container } from './ui'

function Avatar() {
  if (profile.photoUrl) {
    return (
      <img
        src={profile.photoUrl}
        alt={`Photo of ${profile.name}`}
        className="size-40 rounded-2xl object-cover shadow-lg ring-1 ring-stone-900/10 sm:size-48 dark:ring-white/10"
      />
    )
  }
  return (
    <div
      aria-hidden
      className="grid size-40 place-items-center rounded-2xl bg-accent-soft text-5xl font-bold text-accent ring-1 ring-stone-900/5 sm:size-48 dark:ring-white/10"
    >
      {profile.initials}
    </div>
  )
}

export function Hero() {
  return (
    <section id="about" aria-label="Introduction" className="pt-16 pb-8 sm:pt-24">
      <Container>
        <div className="flex flex-col-reverse gap-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            {profile.openToWork && (
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
                Open to opportunities
              </p>
            )}
            <h1 className="text-4xl font-bold tracking-tight text-stone-950 sm:text-5xl dark:text-stone-50">
              {profile.name}
            </h1>
            <p className="mt-2 text-xl font-medium text-accent">{profile.title}</p>
            <p className="mt-5 text-lg leading-relaxed text-stone-600 dark:text-stone-400">{profile.tagline}</p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-stone-500">
              <MapPinIcon width={16} height={16} />
              {profile.location}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 dark:text-stone-950"
                >
                  <ExternalLinkIcon width={18} height={18} />
                  View resume
                </a>
              )}
              <a
                href="#contact"
                className="inline-flex items-center rounded-lg border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-800 transition hover:border-stone-400 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:border-stone-600 dark:hover:bg-stone-900"
              >
                Get in touch
              </a>
              <ul className="ml-1 flex items-center gap-1">
                {profile.socials.map((s) => {
                  const external = !s.href.startsWith('mailto:')
                  return (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        aria-label={s.label}
                        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className="block rounded-md p-2 text-stone-500 transition-colors hover:text-accent"
                      >
                        <SocialIcon name={s.icon} />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
          <Avatar />
        </div>

        <div className="mt-14 max-w-2xl space-y-4 leading-relaxed text-stone-600 dark:text-stone-400">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Container>
    </section>
  )
}
