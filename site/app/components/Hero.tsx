import type { Lang } from '../content/course'
import { home, ui } from '../content/course'
import { WhatsAppIcon, whatsappHref } from '../content/whatsapp'

function Ecg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M0 42h210l14-6 10 18 13-44 12 32 11-9h120l16-7 11 15 12-36 12 28 10-6h140l15-8 11 17 13-40 12 31 11-7h150l14-6 10 16 13-38 12 29 11-8h250"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Hero({ lang, variant = 'course' }: { lang: Lang; variant?: 'academy' | 'course' }) {
  const c = ui[lang]
  const a = home[lang]

  // The academy page introduces the school; the course page sells one course.
  const t =
    variant === 'academy'
      ? { ...c, kicker: a.kicker, h1a: a.h1a, h1b: a.h1b, lede: a.lede, stats: a.stats, cta: a.cta, ctaSub: '' }
      : c

  const apply = variant === 'course'
  const ctaHref = apply ? whatsappHref(lang, 'medical-content-creation') : '#courses'

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* The academy's own cover artwork, faded into the page rather than pasted on it. */}
      <div className="pointer-events-none absolute inset-y-0 end-0 w-[62%] lg:w-[46%]" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-statue.jpg"
          alt=""
          className="h-full w-full object-cover object-top opacity-45 lg:opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10 rtl:bg-gradient-to-l" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="ink-grain absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -top-40 end-[-10rem] h-[32rem] w-[32rem] rounded-full bg-blue/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-0 pt-14 sm:px-8 sm:pt-20">
        <p className="label text-sky">{t.kicker}</p>

        <div className="mt-6 lg:max-w-[44rem]">
          <div>
            <h1 className="display text-[3.25rem] sm:text-[4.75rem] lg:text-[6rem]">
              {t.h1a}
              <br />
              <span className="text-sky">{t.h1b}</span>
            </h1>

            <p className="mt-7 max-w-reading text-[1.0625rem] leading-relaxed text-white/75">{t.lede}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={ctaHref}
                {...(apply ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex items-center gap-2.5 bg-flame px-6 py-3.5 text-[0.9375rem] font-semibold text-white hover:bg-[#c94f1f]"
              >
                {apply && <WhatsAppIcon />}
                {t.cta}
              </a>
              {t.ctaSub && <span className="text-[0.8125rem] text-white/55">{t.ctaSub}</span>}
            </div>
          </div>

          <dl
            className={`mt-12 grid max-w-xl grid-cols-2 gap-x-8 border-t border-white/15 ${
              t.stats.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
            }`}
          >
            {t.stats.map((s) => (
              <div key={s.l} className="border-b border-white/10 py-4 sm:border-b-0">
                <dt className="display text-[2.5rem] text-white">{s.n}</dt>
                <dd className="mt-0.5 text-[0.8125rem] text-white/55">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Ecg className="mt-14 h-10 w-full text-sky/40 sm:mt-16" />
      </div>
    </section>
  )
}
