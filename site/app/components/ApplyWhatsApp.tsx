import type { Lang } from '../content/course'
import { ui } from '../content/course'
import { WHATSAPP_DISPLAY, WhatsAppIcon, whatsappHref } from '../content/whatsapp'

/** The apply section: no form, one WhatsApp chat with the academy. */
export default function ApplyWhatsApp({ lang, course }: { lang: Lang; course?: string }) {
  const t = ui[lang]
  const w = t.whatsapp

  return (
    <section id="apply" className="relative scroll-mt-16 overflow-hidden bg-ink text-white">
      <div className="ink-grain absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="absolute -bottom-40 start-1/2 h-[28rem] w-[40rem] -translate-x-1/2 rounded-full bg-blue/25 blur-[120px] rtl:translate-x-1/2"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div>
            <p className="label text-sky">{t.nav.apply}</p>
            <h2 className="display mt-3 text-[2.5rem] sm:text-[3.25rem]">{t.formTitle}</h2>
            <p className="mt-4 max-w-reading text-[1.0625rem] leading-relaxed text-white/70">{t.formLede}</p>

            <ol className="mt-8 grid max-w-2xl gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              {w.steps.map((step, i) => (
                <li key={step} className="flex gap-3 text-[0.9375rem] leading-snug text-white/75">
                  <span className="display text-[1.5rem] leading-none text-flame">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:text-end">
            <a
              href={whatsappHref(lang, course)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-flame px-8 py-4 text-[1.0625rem] font-semibold text-white hover:bg-[#c94f1f]"
            >
              <WhatsAppIcon className="h-6 w-6" />
              {w.button}
            </a>
            <p className="mt-3 text-[0.875rem] text-white/55">
              {w.or}{' '}
              <a
                href={whatsappHref(lang, course)}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-semibold text-white hover:text-sky"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
