import { education } from '../data/profile'
import { Timeline, TimelineItem } from './Timeline'
import { Section } from './ui'

export function Education() {
  return (
    <Section id="education" title="Education">
      <Timeline>
        {education.map((ed) => (
          <TimelineItem key={`${ed.school}-${ed.start}`} start={ed.start} end={ed.end}>
            <h3 className="text-lg font-semibold text-stone-950 dark:text-stone-50">{ed.school}</h3>
            <p className="font-medium text-accent">{ed.degree}</p>
            {ed.details && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-stone-600 marker:text-stone-400 dark:text-stone-400">
                {ed.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  )
}
