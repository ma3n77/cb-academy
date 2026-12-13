import type { Lang } from '../content/course'
import { academyInstructors, home, instructors, outcomes, pillars, ui } from '../content/course'

export function SectionHead({
  label,
  title,
  lede,
  tone = 'dark',
}: {
  label?: string
  title: string
  lede?: string
  tone?: 'dark' | 'light'
}) {
  return (
    <div className="max-w-3xl">
      {label && <p className={`label ${tone === 'dark' ? 'text-blue' : 'text-sky'}`}>{label}</p>}
      <h2
        className={`display mt-3 text-[2.5rem] sm:text-[3.25rem] ${
          tone === 'dark' ? 'text-ink' : 'text-white'
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-4 max-w-reading text-[1.0625rem] leading-relaxed ${
            tone === 'dark' ? 'text-ink/70' : 'text-white/70'
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  )
}

export function WhoFor({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <section className="border-b border-rule bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
          <SectionHead title={t.whoTitle} />
          <div>
            <ul className="divide-y divide-rule border-y border-rule">
              {t.who.map((w) => (
                <li key={w} className="flex gap-4 py-4">
                  <span className="display mt-0.5 text-lg text-sky">—</span>
                  <span className="text-[1.0625rem] leading-relaxed">{w}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-serif text-[1.0625rem] italic leading-relaxed text-ink/65">{t.whoNote}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Pillars({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <section id="why" className="scroll-mt-16 border-b border-rule bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHead label={t.nav.why} title={t.whyTitle} lede={t.whyLede} />
        <ol className="mt-12 grid gap-x-12 border-t border-rule sm:grid-cols-2">
          {pillars.map((p, i) => (
            <li key={p.title.en} className="border-b border-rule py-6">
              <div className="flex gap-5">
                <span className="display pt-1 text-xl text-blue/45">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-[1.0625rem] font-semibold tracking-tight">{p.title[lang]}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink/70">{p.body[lang]}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Instructors({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <section id="instructors" className="scroll-mt-16 border-b border-rule bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHead label={t.nav.instructors} title={t.instructorsTitle} lede={t.instructorsLede} />

        <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {instructors.map((p) => (
            <article key={p.name}>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/90">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.photo}
                  alt={lang === 'ar' ? p.nameAr : p.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="display mt-5 text-[1.75rem] text-ink">{lang === 'ar' ? p.nameAr : p.name}</h3>
              <p className="mt-1 text-[0.9375rem] text-ink/70">{p.role[lang]}</p>
              <p className="mt-3 border-t border-rule pt-3 text-[0.8125rem] text-ink/55">
                {p.years} {t.years}
              </p>
              <p className="mt-1 text-[0.8125rem] text-ink/55">
                {t.teaches}: {p.teaches[lang]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Every instructor in the academy, across all courses. */
export function AcademyInstructors({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const a = home[lang]
  return (
    <section id="instructors" className="scroll-mt-16 border-b border-rule bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHead label={t.nav.instructors} title={a.instructorsTitle} lede={a.instructorsLede} />

        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {academyInstructors.map((p) => (
            <article key={p.name}>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/90">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.photo}
                  alt={lang === 'ar' ? p.nameAr : p.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="display mt-4 text-[1.5rem] text-ink">{lang === 'ar' ? p.nameAr : p.name}</h3>
              <p className="mt-1 text-[0.875rem] text-ink/70">{p.role[lang]}</p>
              <p className="mt-3 border-t border-rule pt-3 text-[0.8125rem] text-ink/55">
                {p.years} {t.years}
              </p>
              <p className="mt-1 text-[0.8125rem] text-ink/55">{p.teaches[lang]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Outcomes({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="ink-grain absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
          <SectionHead title={t.outcomesTitle} lede={t.outcomesLede} tone="light" />
          <ol className="divide-y divide-white/10 border-y border-white/15">
            {outcomes[lang].map((o, i) => (
              <li key={o} className="flex gap-5 py-4">
                <span className="display pt-0.5 text-lg text-sky">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[1.0625rem] leading-relaxed text-white/85">{o}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Logistics({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <section className="border-b border-rule bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
          <SectionHead title={t.logisticsTitle} lede={t.logisticsLede} />
          <dl className="border-t border-rule">
            {t.logistics.map((row) => (
              <div
                key={row.k}
                className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-b border-rule py-4 sm:grid-cols-[11rem_minmax(0,1fr)]"
              >
                <dt className="label pt-1 text-ink/45">{row.k}</dt>
                <dd className="text-[1.0625rem] leading-relaxed">{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
