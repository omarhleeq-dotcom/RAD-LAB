import type { Metadata } from "next";
import ar from "../../messages/ar.json";
import en from "../../messages/en.json";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

/**
 * Unmatched URLs (the static host serves this as `404.html`). It cannot know the visitor's locale, so it is bilingual:
 * both languages, each with its own `lang`/`dir`. The preview banner (EN + AR) and noindex stay on it too.
 */
export const metadata: Metadata = { title: "404 — RAD-LAB", robots: { index: false, follow: false } };

export default function GlobalNotFound() {
  const langs = [
    { code: "en", dir: "ltr", m: en },
    { code: "ar", dir: "rtl", m: ar },
  ] as const;
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <header className="site-chrome border-b border-line bg-panel">
          <div className="mx-auto flex max-w-3xl items-center px-4 py-2">
            <span dir="ltr" className="site-logo">
              <span>RAD<span>·</span>LAB</span>
            </span>
          </div>
        </header>
        <main id="main-content" className="platform-page mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-10 sm:py-14">
          {langs.map(({ code, dir, m }) => (
            <section key={code} lang={code} dir={dir} data-testid={`not-found-${code}`} className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
              <span className="practice-chip mb-3 tabular-nums" dir="ltr">404</span>
              <h1 className="text-2xl font-bold">{m.notFound.title}</h1>
              <p className="mt-3 text-base text-muted sm:text-lg">{m.notFound.body}</p>
              <p className="mt-5">
                <a href={`/${code}`} className="inline-flex min-h-11 items-center rounded-lg bg-brand px-5 py-2.5 font-medium text-on-brand transition-colors hover:bg-brand-strong">
                  {m.common.backHome}
                </a>
              </p>
            </section>
          ))}
        </main>
        <footer className="site-chrome border-t border-line bg-panel">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-sm text-muted">
            {langs.map(({ code, dir, m }) => (
              <p key={code} role="note" lang={code} dir={dir}>
                <a href={`/${code}/credits`} className="inline-flex min-h-11 items-center text-brand underline hover:text-brand-strong">{m.common.creditsLink}</a>
              </p>
            ))}
          </div>
        </footer>
      </body>
    </html>
  );
}
