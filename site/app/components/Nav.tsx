'use client'

import { useEffect, useState } from 'react'
import type { Lang } from '../content/course'
import { home, ui } from '../content/course'
import { WhatsAppIcon, whatsappHref } from '../content/whatsapp'

export default function Nav({
  lang,
  variant = 'course',
  path = '',
}: {
  lang: Lang
  variant?: 'academy' | 'course'
  /** Route below the language root, e.g. "courses/medical-content-creation/". */
  path?: string
}) {
  const t = ui[lang]
  const a = home[lang]
  const base = lang === 'ar' ? '/ar/' : '/'
  // Keep the language switch on the same page instead of dropping to the home page.
  const langHref = lang === 'en' ? `/ar/${path}` : `/${path}`
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        solid ? 'border-white/10 bg-ink/95 backdrop-blur' : 'border-transparent bg-ink'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 sm:px-8">
        <a href={base} className="flex items-center" aria-label={t.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-academy-wordmark.png"
            alt={t.brand}
            width={790}
            height={238}
            className="h-7 w-auto sm:h-8"
          />
        </a>

        <nav className="ms-auto hidden items-center gap-7 text-[0.8125rem] text-white/70 md:flex">
          {variant === 'academy' ? (
            <>
              <a className="hover:text-white" href="#courses">
                {a.nav}
              </a>
              <a className="hover:text-white" href="#instructors">
                {t.nav.instructors}
              </a>
            </>
          ) : (
            <>
              <a className="hover:text-white" href={base}>
                {a.backToAcademy}
              </a>
              <a className="hover:text-white" href="#why">
                {t.nav.why}
              </a>
              <a className="hover:text-white" href="#curriculum">
                {t.nav.curriculum}
              </a>
              <a className="hover:text-white" href="#instructors">
                {t.nav.instructors}
              </a>
            </>
          )}
        </nav>

        <a
          className="ms-auto text-[0.8125rem] text-white/70 hover:text-white md:ms-0 md:border-s md:border-white/20 md:ps-7"
          href={langHref}
          hrefLang={lang === 'en' ? 'ar' : 'en'}
        >
          {t.langSwitch}
        </a>

        <a
          href={whatsappHref(lang, variant === 'course' ? 'medical-content-creation' : undefined)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-flame px-4 py-2 text-[0.8125rem] font-semibold text-white hover:bg-[#e03d00]"
        >
          <WhatsAppIcon />
          {t.nav.apply}
        </a>
      </div>
    </header>
  )
}
