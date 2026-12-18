import type { ReactNode } from 'react'

/** A vertical list with dates on the left (desktop) and a connecting line. Used for experience and education. */
export function Timeline({ children }: { children: ReactNode }) {
  return <ol className="relative space-y-12">{children}</ol>
}

export function TimelineItem({
  start,
  end,
  children,
}: {
  start: string
  end: string
  children: ReactNode
}) {
  return (
    <li className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <p className="pt-0.5 text-sm font-medium text-stone-500 tabular-nums">
        {start} – {end}
      </p>
      <div className="relative border-l border-stone-200 pl-6 dark:border-stone-800">
        <span
          aria-hidden
          className="absolute top-2 -left-[5px] size-2.5 rounded-full bg-accent ring-4 ring-stone-50 dark:ring-stone-950"
        />
        {children}
      </div>
    </li>
  )
}
