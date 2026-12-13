'use client'

import { useEffect } from 'react'
import type { Lang } from '../content/course'
import { ui } from '../content/course'
import ApplyWhatsApp from './ApplyWhatsApp'
import Courses from './Courses'
import Curriculum from './Curriculum'
import Faq from './Faq'
import Footer from './Footer'
import Hero from './Hero'
import Nav from './Nav'
import { AcademyInstructors, Instructors, Logistics, Outcomes, Pillars, WhoFor } from './Sections'

function Shell({ lang, path, children }: { lang: Lang; path: string; children: React.ReactNode }) {
  const dir = ui[lang].dir

  // The root layout owns <html>, so keep its lang/dir in step with the route.
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang, dir])

  return (
    <div dir={dir} lang={lang} className={lang === 'ar' ? 'font-arabic' : undefined}>
      {children}
      <Footer lang={lang} />
    </div>
  )
}

/** academy.codebluebusiness.com — the academy itself, with its catalogue. */
export function HomePage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang} path="">
      <Nav lang={lang} variant="academy" />
      <main>
        <Hero lang={lang} variant="academy" />
        <Courses lang={lang} />
        <AcademyInstructors lang={lang} />
        <ApplyWhatsApp lang={lang} />
      </main>
    </Shell>
  )
}

/** One course: the Medical Content Creation curriculum in full. */
export function MedicalContentCoursePage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang} path="courses/medical-content-creation/">
      <Nav lang={lang} variant="course" path="courses/medical-content-creation/" />
      <main>
        <Hero lang={lang} variant="course" />
        <WhoFor lang={lang} />
        <Pillars lang={lang} />
        <Curriculum lang={lang} />
        <Instructors lang={lang} />
        <Outcomes lang={lang} />
        <Logistics lang={lang} />
        <Faq lang={lang} />
        <ApplyWhatsApp lang={lang} course="medical-content-creation" />
      </main>
    </Shell>
  )
}
