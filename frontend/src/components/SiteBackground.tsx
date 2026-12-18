import { useSyncExternalStore } from 'react'
import PixelSnow from './backgrounds/PixelSnow'

/** Re-renders when the `.dark` class on <html> changes (the theme toggle in the navbar). */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}
const isDark = () => document.documentElement.classList.contains('dark')

/**
 * Subtle falling pixel snow (PixelSnow from reactbits.dev), fixed behind the whole page.
 * Kept faint on purpose: tweak `opacity`, `density` or `speed` to taste.
 */
export function SiteBackground() {
  const dark = useSyncExternalStore(subscribe, isDark)

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <PixelSnow
        color={dark ? '#e0e7ff' : '#6366f1'}
        lightMode={!dark}
        opacity={dark ? 0.45 : 0.35}
        density={0.25}
        speed={0.4}
        wind={0.1}
        sway={0.3}
        flakeSize={0.8}
        glow={0.4}
        twinkle={0.15}
        mouseInteraction={false}
        intro={false}
      />
    </div>
  )
}
