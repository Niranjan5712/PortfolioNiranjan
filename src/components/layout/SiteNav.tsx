import { useEffect, useState, type ReactElement } from 'react'
import { Menu, X } from 'lucide-react'
import { Magnetic } from '@/components/common/Magnetic'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { Button } from '@/components/ui/button'
import type { NavLink } from '@/types/profile'

interface SiteNavProps {
  brand: string
  links: NavLink[]
}

export function SiteNav({ brand, links }: SiteNavProps): ReactElement {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isMenuOpen])

  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-40 border-b border-transparent bg-background/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 w-[min(1160px,100%-40px)] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-lg font-bold tracking-tight no-underline">
          <i className="size-3 rounded-full bg-[conic-gradient(var(--iris),var(--lagoon),var(--sun),var(--iris))]" />
          {brand}
        </a>
        <ul className="m-0 hidden list-none gap-6 p-0 text-[15px] md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-ink-soft no-underline transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Magnetic strength={0.25}>
              <Button asChild size="pill-sm">
                <a href="#contact">Get in touch</a>
              </Button>
            </Magnetic>
          </div>
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-surface text-ink md:hidden"
            onClick={() => setIsMenuOpen((o) => !o)}
          >
            {isMenuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-background/95 backdrop-blur-xl md:hidden">
          <ul className="mx-auto m-0 grid w-[min(1160px,100%-40px)] list-none gap-1 p-0 py-3 text-[17px]">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block rounded-xl px-3 py-3 text-ink no-underline hover:bg-surface"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <ScrollProgress />
    </nav>
  )
}
