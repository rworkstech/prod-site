import { useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'
import { CloseIcon, MenuIcon } from './Icons'
import { Container } from './ui'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const active = useActiveSection(navItems.map((n) => n.id))
  const [open, setOpen] = useState(false)

  const linkClass = (id: string) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      active === id
        ? 'text-accent'
        : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-50'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur-md dark:border-stone-800/70 dark:bg-stone-950/80">
      <Container className="flex h-16 items-center justify-between">
        <nav aria-label="Main" className="hidden md:block">
          {/* -ml-3 cancels the link padding so "About" lines up with the page content. */}
          <ul className="-ml-3 flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={linkClass(item.id)} aria-current={active === item.id ? 'true' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="rounded-md p-2 text-stone-600 hover:bg-stone-200/60 md:hidden dark:text-stone-400 dark:hover:bg-stone-800"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-stone-200 md:hidden dark:border-stone-800">
          <Container className="py-2">
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={() => setOpen(false)} className={`block ${linkClass(item.id)}`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  )
}
