import type { ReactElement } from 'react'
import { cn } from '@/lib/utils'

interface SkillsMarqueeProps {
  skills: string[]
}

/** A short, still list of core skills. Moving text is hard to read, so nothing scrolls here. */
export function SkillsMarquee({ skills }: SkillsMarqueeProps): ReactElement {
  return (
    <div aria-label="Skills" role="region" className="border-y border-line bg-surface py-[18px]">
      <h2 className="sr-only">Skills</h2>
      <ul className="mx-auto m-0 flex w-[min(1160px,100%-40px)] list-none flex-wrap justify-center gap-2.5 p-0">
        {skills.map((skill, i) => (
          <li
            key={skill}
            className={cn(
              'rounded-full border border-line bg-background px-4 py-1.5 text-[15px] whitespace-nowrap text-ink-soft',
              i < 3 && 'border-ink bg-ink font-semibold text-background',
            )}
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}
