import { useEffect, useState } from 'react'

/** Returns the id of the section currently in view, for highlighting the nav link. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>('')
  const key = ids.join(',')

  useEffect(() => {
    const elements = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          setActive(visible[0].target.id)
        }
      },
      // A section counts as active while it crosses the upper part of the viewport.
      { rootMargin: '-30% 0px -60% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])

  return active
}
