import type { Lang } from '../content/course'
import { ui } from '../content/course'

export default function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-rule bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-baseline sm:px-8">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-academy-dark.png"
            alt={t.brand}
            width={790}
            height={290}
            className="h-11 w-auto"
          />
          <p className="mt-1.5 max-w-reading text-[0.8125rem] leading-relaxed text-ink/55">{t.footerNote}</p>
        </div>
        <div className="sm:ms-auto sm:text-end">
          <a
            href="https://codebluebusiness.com"
            className="text-[0.8125rem] text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue"
          >
            {t.backToSite}
          </a>
          <p className="mt-1.5 text-[0.8125rem] text-ink/45">© {year} Code Blue Marketing Solutions</p>
        </div>
      </div>
    </footer>
  )
}
