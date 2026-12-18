import { projects } from '../data/profile'
import { GitHubIcon } from './Icons'
import { Section, TagList } from './ui'

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.name}
            className={`group relative flex flex-col rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md dark:border-stone-800 dark:bg-stone-900/50 ${
              project.repoUrl ? 'cursor-pointer' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-stone-950 dark:text-stone-50">
                {project.repoUrl ? (
                  // The ::after overlay stretches this link over the whole card, so clicking anywhere opens the repo.
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} source code on GitHub`}
                    className="transition-colors group-hover:text-accent after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
                  >
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              {project.repoUrl && (
                <span aria-hidden className="shrink-0 p-1.5 text-stone-500 transition-colors group-hover:text-accent">
                  <GitHubIcon width={18} height={18} />
                </span>
              )}
            </div>
            <p className="mt-2 text-stone-600 dark:text-stone-400">{project.description}</p>
            {project.highlights && project.highlights.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-stone-600 marker:text-stone-400 dark:text-stone-400">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            <div className="mt-auto">
              <TagList items={project.skills} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
