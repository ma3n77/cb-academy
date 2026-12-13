'use client'

import { useState } from 'react'
import type { Lang, Session } from '../content/course'
import { parts, ui } from '../content/course'
import { SectionHead } from './Sections'

function SessionRow({ s, lang, open, onToggle }: { s: Session; lang: Lang; open: boolean; onToggle: () => void }) {
  const t = ui[lang]
  const id = `s-${s.code.replace('.', '-')}`

  return (
    <div className="border-b border-rule">
      <h4>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="group flex w-full items-baseline gap-4 py-4 text-start"
        >
          <span className="label min-w-[2.5rem] pt-1 text-blue/60">{s.code}</span>
          <span className="flex-1 text-[1.0625rem] font-semibold tracking-tight group-hover:text-blue">
            {s.title[lang]}
          </span>
          <span className="text-[0.8125rem] tabular-nums text-ink/45">
            {s.hours}
            {t.hours}
          </span>
          <span
            aria-hidden="true"
            className={`display ms-1 w-4 text-center text-lg leading-none text-ink/40 transition-transform duration-200 ${
              open ? 'rotate-45' : ''
            }`}
          >
            +
          </span>
        </button>
      </h4>

      {open && (
        <div id={id} className="pb-6 ps-[3.5rem] pe-2">
          <p className="label text-ink/40">{t.ilosLabel}</p>
          <ul className="mt-2.5 space-y-1.5">
            {s.ilos[lang].map((i) => (
              <li key={i} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink/80">
                <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-sky" aria-hidden="true" />
                <span>{i}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-s-2 border-flame/70 ps-4 text-[0.9375rem] leading-relaxed">
            <span className="label me-2 text-flame">{t.assignmentLabel}</span>
            {s.assignment ? s.assignment[lang] : <span className="text-ink/50">{t.noAssignment}</span>}
          </p>
        </div>
      )}
    </div>
  )
}

export default function Curriculum({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const [open, setOpen] = useState<string | null>('1.1')

  return (
    <section id="curriculum" className="scroll-mt-16 border-b border-rule bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHead label={t.nav.curriculum} title={t.curriculumTitle} lede={t.curriculumLede} />

        <div className="mt-14 space-y-14">
          {parts.map((p) => (
            <div key={p.number} className="relative ps-0 lg:ps-[7.5rem]">
              <div className="lg:absolute lg:inset-y-0 lg:start-0 lg:w-[6rem]">
                <span className="display block text-[3rem] leading-none text-blue/20 lg:text-[4rem]">
                  {p.number}
                </span>
              </div>

              <div className="mt-2 lg:mt-0">
                <p className="label text-ink/40">
                  {t.part} {p.number} · {p.instructor}
                </p>
                <h3 className="display mt-2 text-[2rem] text-ink sm:text-[2.5rem]">{p.name[lang]}</h3>

                <div className="mt-5 border-t border-rule">
                  {p.sessions.map((s) => (
                    <SessionRow
                      key={s.code}
                      s={s}
                      lang={lang}
                      open={open === s.code}
                      onToggle={() => setOpen(open === s.code ? null : s.code)}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
