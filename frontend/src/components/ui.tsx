import type { ReactNode } from 'react'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-4xl px-6 ${className}`}>{children}</div>
}

export function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="py-16 sm:py-20">
      <Container>
        <h2
          id={`${id}-heading`}
          className="mb-10 flex items-center gap-4 text-sm font-semibold tracking-[0.2em] text-accent uppercase"
        >
          {title}
          <span aria-hidden className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        </h2>
        {children}
      </Container>
    </section>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">{children}</li>
  )
}

export function TagList({ items }: { items: string[] }) {
  if (items.length === 0) return null
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills used">
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </ul>
  )
}
