'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/bio', label: 'Bio' },
  { href: '/writings', label: 'Writings' },
  { href: '/podcast', label: 'Podcast' },
  { href: '/special-stains', label: 'Special Stains' },
  { href: '/misc', label: 'Misc' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const pathname = usePathname()

  return (
    // transparent so the mountain bg shows through
    <header className="text-ink/90">
      {/* add vertical breathing room so it’s not stuck to the top */}
      <div className="mx-auto max-w-6xl px-4 pt-8">
        {/* centered nav */}
        <nav aria-label="Primary" className="flex justify-center">
          <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-10 gap-y-3 p-0">
            {links.map((l) => {
              const active = pathname === l.href
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={[
                      'font-display leading-none',
                      'text-[20px] md:text-[22px]',
                      'underline-offset-8',
                      active ? 'underline decoration-2' : 'hover:underline',
                    ].join(' ')}
                  >
                    {l.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* centered image directly under nav */}
        <div className="mt-6 flex justify-center">
          <Image
            src="/img/typewriter.webp"
            alt=""
            width={220}
            height={220}
            className="h-[150px] w-[180px] object-cover md:h-[180px] md:w-[200px]"
            priority
          />
        </div>

        {/* thin rule like the live site */}
        <hr className="mt-6 border-t border-black/40" />
      </div>
    </header>
  )
}
