import type { Course, Lang } from '../content/course'
import { courses, home } from '../content/course'
import { WhatsAppIcon, whatsappHref } from '../content/whatsapp'
import { SectionHead } from './Sections'
/** A slide card floating behind the instructor on the recorded course's thumbnail. */
function Slide({ className, chart = false }: { className: string; chart?: boolean }) {
  return (
    <div
      className={`absolute rounded-[0.6cqw] border border-sky/40 bg-[#0b1a4d]/80 p-[1.2cqw] shadow-[0_1cqw_3cqw_rgba(0,0,0,0.45)] backdrop-blur-sm ${className}`}
    >
      <div className="h-[0.9cqw] w-1/2 rounded-full bg-sky/70" />
      {chart ? (
        <div className="mt-[1.2cqw] flex h-[6cqw] items-end gap-[0.8cqw]">
          {[45, 70, 55, 95].map((v, i) => (
            <div key={i} className={`flex-1 rounded-t-[0.3cqw] ${i === 3 ? 'bg-flame' : 'bg-sky/50'}`} style={{ height: `${v}%` }} />
          ))}
        </div>
      ) : (
        <div className="mt-[1.2cqw] space-y-[0.8cqw]">
          <div className="h-[0.6cqw] w-full rounded-full bg-white/25" />
          <div className="h-[0.6cqw] w-4/5 rounded-full bg-white/25" />
          <div className="h-[0.6cqw] w-3/5 rounded-full bg-white/25" />
        </div>
      )}
    </div>
  )
}

/**
 * The card's thumbnail: the instructors, cut out of the studio backdrop, on the
 * academy's ink and electric blue. Sized in container units, so it scales like
 * an image at every card width and the text never reflows.
 */
function Thumb({ c, lang }: { c: Course; lang: Lang }) {
  const live = c.status === 'open'
  const group = c.thumb.photos.length > 1

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-ink [container-type:inline-size]">
      {/* light rising behind the people, and a grid fading out downwards */}
      <div
        className={`absolute inset-0 ${
          group
            ? 'bg-[radial-gradient(60%_60%_at_50%_100%,rgba(2,36,255,0.9),transparent_75%)]'
            : 'bg-[radial-gradient(45%_70%_at_72%_100%,rgba(2,36,255,0.9),transparent_75%)] rtl:bg-[radial-gradient(45%_70%_at_28%_100%,rgba(2,36,255,0.9),transparent_75%)]'
        }`}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(91,124,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(91,124,255,0.08)_1px,transparent_1px)] bg-[size:5cqw_5cqw] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />

      {group ? (
        // the instructors side by side, each shown whole; only their transparent margins overlap
        <div className="absolute inset-x-0 bottom-0 flex h-[72%] items-end justify-center">
          {c.thumb.photos.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              className={`relative -mx-[4.3cqw] h-full w-auto max-w-none drop-shadow-[0_0_1.5cqw_rgba(0,0,0,0.55)] ${i === 1 ? 'z-10' : ''}`}
            />
          ))}
        </div>
      ) : (
        <>
          <Slide className="bottom-[30%] start-[5%] w-[20%] -rotate-6" />
          <Slide className="bottom-[12%] start-[27%] w-[19%] rotate-[4deg]" chart />
          <div className="absolute bottom-[46%] start-[36%] grid h-[8cqw] w-[8cqw] rotate-6 place-items-center rounded-[1.4cqw] border border-sky/60 bg-blue text-[3.2cqw] font-bold text-white shadow-[0_0_4cqw_rgba(2,36,255,0.9)]">
            AI
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={c.thumb.photos[0]}
            alt=""
            loading="lazy"
            className="absolute bottom-0 end-[2%] h-[84%] w-auto max-w-none drop-shadow-[0_0_1.5cqw_rgba(0,0,0,0.55)]"
          />
        </>
      )}

      {/* ground the figures */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-[6%] bg-gradient-to-t from-ink/60 to-transparent" />

      <div className="absolute inset-x-0 top-0 z-30 flex items-start justify-between p-[4.5cqw]">
        <div className={group ? '' : 'max-w-[52%]'}>
          <span className="label inline-flex w-fit items-center gap-2 border border-white/15 bg-ink/60 px-2.5 py-1.5 text-white backdrop-blur-sm">
            <span className={`h-1.5 w-1.5 rounded-full ${live ? 'animate-pulse bg-flame' : 'bg-sky'}`} />
            {c.thumb.tag[lang]}
          </span>
          <p className={`display mt-[2.5cqw] text-white ${lang === 'ar' ? 'text-[4.6cqw]' : 'text-[6cqw]'}`}>
            {c.title[lang]}
          </p>
          <span className="mt-[1.8cqw] block h-[0.8cqw] w-[8cqw] bg-flame" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-academy-wordmark.png" alt="" className="h-[5cqw] w-auto opacity-90" />
      </div>
    </div>
  )
}

export default function Courses({ lang }: { lang: Lang }) {
  const t = home[lang]

  return (
    <section id="courses" className="scroll-mt-16 border-b border-rule bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHead label={t.nav} title={t.coursesTitle} lede={t.coursesLede} />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {courses.map((c, i) => (
            <article key={c.slug} className="flex flex-col border border-rule bg-white">
              <Thumb c={c} lang={lang} />

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="display text-xl text-blue/40">{String(i + 1).padStart(2, '0')}</span>
                  <span
                    className={`label px-2 py-1 ${
                      c.status === 'open'
                        ? 'bg-flame text-white'
                        : c.status === 'available'
                          ? 'bg-blue text-white'
                          : 'bg-ink/5 text-ink/50'
                    }`}
                  >
                    {t.status[c.status]}
                  </span>
                  <span className="text-[0.8125rem] text-ink/55">{c.format[lang]}</span>
                </div>

                <h3 className="display mt-4 text-[1.875rem] text-ink sm:text-[2.125rem]">{c.title[lang]}</h3>
                <p className="mt-3 text-[1rem] leading-relaxed text-ink/75">{c.blurb[lang]}</p>

                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-rule pt-4">
                  {c.facts[lang].map((f) => (
                    <li key={f} className="text-[0.8125rem] text-ink/60">
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                  <a
                    href={whatsappHref(lang, c.slug)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-flame px-6 py-3 text-[0.9375rem] font-semibold text-white hover:bg-[#c94f1f]"
                  >
                    <WhatsAppIcon />
                    {t.applyWhatsapp}
                  </a>
                  {c.href && (
                    <a
                      href={lang === 'ar' ? `/ar${c.href}` : c.href}
                      className="inline-block border border-ink/25 px-6 py-3 text-[0.9375rem] font-semibold text-ink hover:border-ink hover:bg-ink hover:text-white"
                    >
                      {t.seeCourse}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-rule pt-8">
          <h3 className="display text-[1.75rem] text-ink/45">{t.moreTitle}</h3>
          <p className="mt-2 max-w-reading text-[0.9375rem] leading-relaxed text-ink/60">{t.moreBody}</p>
        </div>
      </div>
    </section>
  )
}
