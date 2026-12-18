import { experience } from '../data/profile'
import { Timeline, TimelineItem } from './Timeline'
import { Section, TagList } from './ui'

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Timeline>
        {experience.map((job) => (
          <TimelineItem key={`${job.company}-${job.start}`} start={job.start} end={job.end}>
            <h3 className="text-lg font-semibold text-stone-950 dark:text-stone-50">{job.role}</h3>
            <p className="font-medium text-accent">
              {job.company}
              {job.location && <span className="font-normal text-stone-500"> · {job.location}</span>}
            </p>
            <p className="mt-3 text-stone-600 dark:text-stone-400">{job.summary}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-stone-600 marker:text-stone-400 dark:text-stone-400">
              {job.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <TagList items={job.skills} />
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  )
}
