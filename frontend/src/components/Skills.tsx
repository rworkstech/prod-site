import { skills } from '../data/profile'
import { Section, Tag } from './ui'

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-6">
        {skills.map((group) => (
          <div key={group.label} className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-8">
            <dt className="pt-1 text-sm font-medium text-stone-500">{group.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
