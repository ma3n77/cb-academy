import type { Lang } from '../content/course'
import { faq, ui } from '../content/course'
import { SectionHead } from './Sections'

export default function Faq({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <section className="border-b border-rule bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
          <SectionHead title={t.faqTitle} />
          <div className="border-t border-rule">
            {faq.map((f) => (
              <details key={f.q.en} className="group border-b border-rule py-4">
                <summary className="flex cursor-pointer list-none items-baseline gap-4 text-[1.0625rem] font-semibold tracking-tight marker:hidden hover:text-blue">
                  <span className="flex-1">{f.q[lang]}</span>
                  <span
                    aria-hidden="true"
                    className="display w-4 text-center text-lg leading-none text-ink/40 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-reading text-[0.9375rem] leading-relaxed text-ink/75">{f.a[lang]}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
